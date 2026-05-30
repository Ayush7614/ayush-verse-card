import json
import typer

from .render import boot, render_full, render_json

app = typer.Typer(
    help="NeuralVerse transmission — Felix-Ayush terminal business card",
    no_args_is_help=False,
)


@app.callback(invoke_without_command=True)
def main(
    ctx: typer.Context,
    json_out: bool = typer.Option(False, "--json", "-j", help="Export profile as JSON"),
    no_boot: bool = typer.Option(False, "--no-boot", help="Skip boot animation"),
):
    """Run the default transmission view."""
    if ctx.invoked_subcommand is not None:
        return
    if json_out:
        render_json()
        raise typer.Exit()
    if not no_boot:
        boot()
    render_full()


@app.command("json")
def json_cmd():
    """Print profile JSON."""
    from .data import PROFILE

    print(json.dumps(PROFILE, indent=2))


if __name__ == "__main__":
    app()
