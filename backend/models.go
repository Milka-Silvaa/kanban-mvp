package main

import (
	"errors"
	"strings"
	"sync"
)

const (
	StatusTodo    = "todo"
	StatusProgress = "progress"
	StatusDone    = "done"
)

type Task struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description,omitempty"`
	Status      string `json:"status"`
}

type TaskStore struct {
	mu     sync.RWMutex
	tasks  map[int]Task
	nextID int
}

func NewTaskStore() *TaskStore {
	return &TaskStore{
		tasks:  make(map[int]Task),
		nextID: 1,
	}
}

func validStatus(status string) bool {
	return status == StatusTodo || status == StatusProgress || status == StatusDone
}

func validateTask(task Task) error {
	if strings.TrimSpace(task.Title) == "" {
		return errors.New("title is required")
	}
	if !validStatus(task.Status) {
		return errors.New("status must be todo, progress or done")
	}
	return nil
}
