package main

import (
	"encoding/hex"
	"encoding/json"
	"os"
	"slices"
	"time"

	"github.com/zeebo/blake3"
)

type row struct {
	Library string  `json:"library"`
	Task    string  `json:"task"`
	Ns      float64 `json:"ns"`
	Digest  string  `json:"digest"`
}

func main() {
	data, err := os.ReadFile(os.Args[1])
	must(err)
	rows := []row{}
	for _, t := range []struct {
		name string
		size int
	}{{"64 B", 64}, {"1 KB", 1024}, {"4 KB", 4096}, {"16 KB", 16384}, {"1 MB", 1048576}} {
		count := min(4096, len(data)/t.size)
		var digest [32]byte
		ns := measure(func() {
			for n := range count {
				digest = blake3.Sum256(data[n*t.size : (n+1)*t.size])
			}
		})
		rows = append(rows, row{"zeebo/blake3", t.name, ns / float64(count), hex.EncodeToString(digest[:])})
	}
	must(json.NewEncoder(os.Stdout).Encode(rows))
}

func measure(call func()) float64 {
	for start := time.Now(); ; {
		call()
		if time.Since(start) >= 200*time.Millisecond {
			break
		}
	}
	samples := []time.Duration{}
	total := time.Duration(0)
	for len(samples) < 7 || (total < 400*time.Millisecond && len(samples) < 1000) {
		start := time.Now()
		call()
		took := time.Since(start)
		samples = append(samples, took)
		total += took
	}
	slices.Sort(samples)
	return float64(samples[len(samples)/2])
}

func must(err error) {
	if err != nil {
		panic(err)
	}
}
