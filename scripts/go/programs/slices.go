package main

import (
	"fmt"
	"maps"
	"slices"
	"sort"
)

func main() {
	a := [5]int{1, 2, 3, 4, 5}
	s := a[1:3]
	fmt.Println(s, len(s), cap(s))
	s = append(s, 99)
	fmt.Println(a, s)
	t := append(s, 7, 8, 9)
	t[0] = -1
	fmt.Println(a, s, t, len(t))
	b := a
	b[0] = 100
	fmt.Println(a == b, a[0], b[0])
	c := make([]int, 2, 10)
	n := copy(c, a[:])
	fmt.Println(c, n, c[:4], a[1:2:3])
	var grow []int
	last := -1
	for i := range 2000 {
		grow = append(grow, i)
		if cap(grow) != last {
			last = cap(grow)
			fmt.Print(last, " ")
		}
	}
	fmt.Println()
	words := []string{"pear", "fig", "apple"}
	slices.Sort(words)
	fmt.Println(words, slices.Contains(words, "fig"), slices.Index(words, "pear"), len(words))
	slices.SortFunc(words, func(a, b string) int { return len(a) - len(b) })
	fmt.Println(words)
	sort.Slice(words, func(i, j int) bool { return words[i] > words[j] })
	fmt.Println(words)
	m := map[string]int{"b": 2, "a": 1, "c": 3}
	delete(m, "b")
	v, ok := m["b"]
	fmt.Println(m, v, ok, len(m), slices.Sorted(maps.Keys(m)))
	grid := [][]int{{1, 2}, {3}}
	grid[1] = append(grid[1], 4)
	fmt.Println(grid, slices.Max(grid[1]), slices.Equal(grid[0], []int{1, 2}))
	clear(m)
	fmt.Println(m)
}
