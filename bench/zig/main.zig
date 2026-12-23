const std = @import("std");
const Blake3 = std.crypto.hash.Blake3;

var io: std.Io = undefined;
const gpa = std.heap.smp_allocator;

const Task = struct { name: []const u8, size: usize };
const tasks = [_]Task{
    .{ .name = "64 B", .size = 64 },
    .{ .name = "1 KB", .size = 1024 },
    .{ .name = "4 KB", .size = 4096 },
    .{ .name = "16 KB", .size = 16384 },
    .{ .name = "1 MB", .size = 1048576 },
};

pub fn main(init: std.process.Init) !void {
    io = init.io;
    const args = try init.minimal.args.toSlice(init.arena.allocator());
    const data = try std.Io.Dir.cwd().readFileAlloc(io, args[1], gpa, .unlimited);
    var buffer: [4096]u8 = undefined;
    var file: std.Io.File.Writer = .init(.stdout(), io, &buffer);
    const out = &file.interface;
    for (tasks) |task| {
        const count = @min(4096, data.len / task.size);
        const ns = measure(data, task.size, count) / count;
        const digest = once(data, task.size, count);
        try out.print("{s}\t{d}\t{x}\n", .{ task.name, ns, &digest });
    }
    try out.flush();
}

fn once(data: []const u8, size: usize, count: usize) [32]u8 {
    var digest: [32]u8 = undefined;
    for (0..count) |n| {
        Blake3.hash(data[n * size ..][0..size], &digest, .{});
        std.mem.doNotOptimizeAway(&digest);
    }
    return digest;
}

fn now() u64 {
    return @intCast(std.Io.Clock.awake.now(io).nanoseconds);
}

fn measure(data: []const u8, size: usize, count: usize) u64 {
    const start = now();
    while (true) {
        _ = once(data, size, count);
        if (now() - start >= 200_000_000) break;
    }
    var samples: [1000]u64 = undefined;
    var n: usize = 0;
    var total: u64 = 0;
    while (n < 7 or (total < 400_000_000 and n < samples.len)) : (n += 1) {
        const from = now();
        _ = once(data, size, count);
        samples[n] = now() - from;
        total += samples[n];
    }
    std.mem.sort(u64, samples[0..n], {}, std.sort.asc(u64));
    return samples[n / 2];
}
