package main

import (
	"context"
	"errors"
	"fmt"
	"runtime"
	"sync"
	"sync/atomic"
	"time"
)

func worker(id int, jobs <-chan int, out chan<- [2]int) {
	for j := range jobs {
		time.Sleep(time.Duration(j) * 100 * time.Millisecond)
		out <- [2]int{id, j * j}
	}
}

func main() {
	jobs, out := make(chan int), make(chan [2]int)
	var wg sync.WaitGroup
	for id := range 3 {
		wg.Go(func() { worker(id, jobs, out) })
	}
	go func() {
		for i := 1; i <= 6; i++ {
			jobs <- i
		}
		close(jobs)
		wg.Wait()
		close(out)
	}()
	sum := 0
	for r := range out {
		sum += r[1]
	}
	fmt.Println("sum", sum)

	unsafe, safe := 0, 0
	var mu sync.Mutex
	var count atomic.Int64
	for range 100 {
		wg.Go(func() {
			n := unsafe
			runtime.Gosched()
			unsafe = n + 1
			mu.Lock()
			defer mu.Unlock()
			m := safe
			runtime.Gosched()
			safe = m + 1
			count.Add(1)
		})
	}
	wg.Wait()
	fmt.Println(unsafe < 100, safe, count.Load())

	ctx, cancel := context.WithTimeout(context.Background(), 250*time.Millisecond)
	defer cancel()
	ticks := 0
	tick := time.NewTicker(100 * time.Millisecond)
	defer tick.Stop()
loop:
	for {
		select {
		case <-tick.C:
			ticks++
		case <-ctx.Done():
			break loop
		}
	}
	fmt.Println(ticks, ctx.Err(), errors.Is(ctx.Err(), context.DeadlineExceeded))
	parent, stop := context.WithCancel(context.Background())
	child, stopChild := context.WithTimeout(parent, time.Hour)
	defer stopChild()
	stop()
	<-child.Done()
	fmt.Println(child.Err())

	box := make(chan string, 2)
	box <- "a"
	box <- "b"
	select {
	case box <- "c":
		fmt.Println("sent")
	default:
		fmt.Println("full", len(box), cap(box))
	}
	close(box)
	fmt.Println(<-box, <-box)
	v, ok := <-box
	fmt.Printf("%q %v\n", v, ok)

	var once sync.Once
	for range 3 {
		once.Do(func() { fmt.Println("once") })
	}
	start := time.Now()
	time.Sleep(90 * time.Millisecond)
	fmt.Println(time.Since(start) >= 90*time.Millisecond, (1500 * time.Millisecond).String())
}
