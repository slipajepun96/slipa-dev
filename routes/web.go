package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/head"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/home"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", home.Show).WithHead(head.Head{
		Title:         "Slipa Dev Studio · Software solutions for your business",
		TitleTemplate: "%s",
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
