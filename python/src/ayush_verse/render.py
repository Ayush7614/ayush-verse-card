import json
import time

from rich import box
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.text import Text
from rich.progress import Progress, SpinnerColumn, TextColumn

from .data import BOOT, LOGO, PROFILE

console = Console()


def boot():
    with Progress(
        SpinnerColumn(),
        TextColumn("[bold magenta]{task.description}"),
        console=console,
        transient=True,
    ) as progress:
        task = progress.add_task(BOOT[0], total=None)
        for line in BOOT[1:]:
            time.sleep(0.25)
            progress.update(task, description=line)
        time.sleep(0.3)
    console.print("[bold green]✓ UPLINK ESTABLISHED[/]\n")


def render_full():
    console.print(Text(LOGO, style="bold orange_red1"))
    console.print()
    console.print(f"[bold]{PROFILE['alias']}[/] · [white]{PROFILE['name']}[/]")
    console.print(f"[orange3]{PROFILE['tagline']}[/]")
    console.print(f"[dim]{PROFILE['location']}[/]\n")

    console.print("[cyan bold]$ whoami[/]")
    console.print(f"  > {PROFILE['bio']}\n")

    console.print("[cyan bold]$ cat ./now.txt[/]")
    for line in PROFILE["now"]:
        console.print(f"  > {line}")
    console.print()

    stats = PROFILE["stats"]
    table = Table(title="live stats", box=box.ROUNDED, border_style="magenta")
    table.add_column("metric", style="orange_red1")
    table.add_column("value", style="white")
    for k, v in stats.items():
        table.add_row(k, str(v))
    console.print(table)
    console.print()

    console.print("[cyan bold]$ ls ./flagship/[/]")
    for p in PROFILE["flagship"]:
        console.print(f"  [bold orange_red1]▸[/] [bold]{p['name']}[/] — {p['desc']}")
        console.print(f"    [dim]{p['url']}[/]")
    console.print()

    console.print("[cyan bold]$ echo $STACK[/]")
    console.print("  " + " ".join(f"[orange_red1][{s}][/]" for s in PROFILE["stack"]))
    console.print()

    console.print("[cyan bold]$ open --channels[/]")
    for i, (label, url) in enumerate(PROFILE["links"], 1):
        console.print(f"  [bold]{i:02d}.[/] [orange_red1]{label}[/]")
        console.print(f"      {url}")
    console.print()

    console.print(
        Panel(
            "[bold]if you vibe with the verse, fuel the transmission[/]\n\n"
            "⭐ [link=https://github.com/Ayush7614/ayush-verse-card]Star ayush-verse-card[/]\n"
            "📡 npm: [cyan]npx ayush-verse[/] · pip: [cyan]pipx run ayush-verse[/]\n\n"
            "[dim]© 2026 Ayush Kumar · shipped in the open[/]",
            border_style="yellow",
        )
    )


def render_json():
    console.print_json(json.dumps(PROFILE, indent=2))
