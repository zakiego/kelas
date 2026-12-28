package main

import (
	"errors"
	"fmt"
	"os"
)

type Shape interface {
	Area() float64
}
type Square struct{ Side float64 }
type Circle struct{ R float64 }

func (s Square) Area() float64  { return s.Side * s.Side }
func (c *Circle) Area() float64 { return 3 * c.R * c.R }

type Named struct {
	Square
	Name string
	tags []string
}

type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }
func (s *Stack[T]) Pop() (T, bool) {
	var zero T
	if len(s.items) == 0 {
		return zero, false
	}
	v := s.items[len(s.items)-1]
	s.items = s.items[:len(s.items)-1]
	return v, true
}

func Map[T, U any](in []T, f func(T) U) []U {
	out := make([]U, 0, len(in))
	for _, v := range in {
		out = append(out, f(v))
	}
	return out
}

var ErrEmpty = errors.New("empty")

type RangeError struct{ Got int }

func (e *RangeError) Error() string { return fmt.Sprintf("%d is out of range", e.Got) }

func check(n int) error {
	switch {
	case n == 0:
		return fmt.Errorf("check %d: %w", n, ErrEmpty)
	case n > 10:
		return &RangeError{n}
	}
	return nil
}

func trap() error {
	var e *RangeError
	return e
}

func safe(f func()) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = fmt.Errorf("recovered: %v", r)
		}
	}()
	f()
	return nil
}

func main() {
	shapes := []Shape{Square{2}, &Circle{1}, Named{Square{3}, "big", nil}}
	for _, s := range shapes {
		switch v := s.(type) {
		case Square:
			fmt.Println("square", v.Side, v.Area())
		case *Circle:
			fmt.Println("circle", v.R, v.Area())
		default:
			fmt.Printf("%T %+v %v\n", v, v, v.Area())
		}
	}
	a := Named{Name: "x"}
	b := a
	b.Name = "y"
	p := &a
	p.Side = 9
	fmt.Println(a, b, a.Side, *p)
	var st Stack[string]
	st.Push("a")
	st.Push("b")
	fmt.Println(st.Pop())
	fmt.Println(Map([]int{1, 2}, func(n int) string { return fmt.Sprint(n * n) }))
	for _, n := range []int{0, 5, 11} {
		err := check(n)
		var re *RangeError
		fmt.Println(err, errors.Is(err, ErrEmpty), errors.As(err, &re), re != nil && re.Got == 11)
	}
	fmt.Println(trap() == nil, errors.Join(ErrEmpty, errors.New("two")))
	fmt.Println(safe(func() { var m map[string]int; m["a"] = 1 }))
	fmt.Println(safe(func() { panic("own") }))
	for i := range 3 {
		defer fmt.Print("deferred ", i, "\n")
	}
	_, err := os.ReadFile("missing.txt")
	fmt.Println(errors.Is(err, os.ErrNotExist))
	fmt.Println(os.WriteFile("note.txt", []byte("hi"), 0o644))
	data, err := os.ReadFile("note.txt")
	fmt.Println(string(data), err)
	fs := []func() int{}
	for i := 0; i < 3; i++ {
		fs = append(fs, func() int { return i * i })
	}
	fmt.Println(fs[0](), fs[1](), fs[2]())
	seq := func(yield func(int) bool) {
		for i := 10; ; i += 10 {
			if !yield(i) {
				return
			}
		}
	}
	for v := range seq {
		if v > 30 {
			break
		}
		fmt.Print(v, " ")
	}
	fmt.Println()
}
