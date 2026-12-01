import { Component, ViewChild, OnInit, inject, TemplateRef } from "@angular/core";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { fromEvent } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";

import { Leg } from "../shared/rung-generator/rung-util";
import { SubscriptionAbstract } from "../core/subscription-abstract";
import { GameSetupService } from "../shared/game-setup/game-setup.service";
import { RungContainerAdapter } from "../shared/game-setup/rung.cell.adapter";
import { RungViewerAppService } from "../shared/rung-viewer-app/rung-viewer-app.service";
import { RungViewerAppComponent } from "../shared/rung-viewer-app/rung-viewer-app.component";

@Component({
    selector: "app-demo-ladder-game-play",
    templateUrl: "./demo.ladder.game.play.html",
    styleUrl: "./demo.ladder.game.play.css",
    imports: [RungViewerAppComponent, MatDialogModule, FaIconComponent],
    providers: [RungViewerAppService],
})
export class DemoLadderGamePlay extends SubscriptionAbstract implements OnInit {
    @ViewChild('confirmExitContent') private confirmExitContent!: TemplateRef<unknown>;

    private readonly gameSetupService: GameSetupService = inject(GameSetupService);
    private readonly rungViewerAppService: RungViewerAppService = inject(RungViewerAppService);
    public readonly closeIcon = faXmark;
    private readonly router: Router = inject(Router);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly dialog = inject(MatDialog);

    ngOnInit(): void {
        if (!this.hasRungs()) {
            this.router.navigate(["setup"], {
                relativeTo: this.activatedRoute.parent
            });

            return;
        }

        this.initializeSubscribers();
    }

    private initializeSubscribers(): void {
        history.pushState(null, "", location.href);

        fromEvent(window, "popstate")
            .pipe(takeUntil(this.getDestroyInterceptor()))
            .subscribe(() => {
                this.back();
            });
    }

    getLegs(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    hasLegs() {
        return this.gameSetupService.hasLegs();
    }

    hasRungs() {
        return this.gameSetupService.hasRungs();
    }

    getRungContainers(): RungContainerAdapter[] {
        return this.gameSetupService.getGeneratedRungs();
    }

    isPlaying(): boolean {
        return this.rungViewerAppService.isPlaying();
    }

    isCompleted(): boolean {
        return this.rungViewerAppService.isCompleted();
    }

    back(): void {
        if (this.isCompleted()) {
            this.exit();
            return;
        }

        if (this.isPlaying()) {
            history.pushState(null, "", location.href);

            this.confirmExit();

            return;
        }

        this.router.navigate(["setup"], {
            relativeTo: this.activatedRoute.parent,
        });
    }

    exit(): void {
        if (this.isPlaying() || this.isCompleted()) {
            this.gameSetupService.reset();
        }

        this.router.navigate(["setup"], {
            relativeTo: this.activatedRoute.parent,
        });
    }

    private confirmExit(): void {
        this.dialog.open(this.confirmExitContent, {
            width: '400px',
            maxWidth: '95vw',
            autoFocus: false,
        });
    }
}
