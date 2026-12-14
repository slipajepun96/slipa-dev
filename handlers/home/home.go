package home

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/services"
)

func Show(r *web.Request) *web.Response {
	return inertia.Render("Home", inertia.Props{"company": services.From(r).Company})
}
