package main

import (
	"log"
	"net/http"
)

func main() {
	store := NewTaskStore()

	mux := http.NewServeMux()
	mux.HandleFunc("/tasks", store.TasksHandler)
	mux.HandleFunc("/tasks/", store.TaskHandler)

	handler := corsMiddleware(mux)

	log.Println("Backend running at http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", handler))
}
