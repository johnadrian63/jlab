import { Component, ViewChild, OnInit, inject } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { fromEvent } from "rxjs";
import { takeUntil } from "rxjs/operators";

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
    providers: [RungViewerAppService],
    imports: [RungViewerAppComponent]
})
export class DemoLadderGamePlay extends SubscriptionAbstract implements OnInit {
    @ViewChild("confirmExitContent", { static: false }) public confirmExitContent!: NgbModal;

    played: boolean = false;

    private readonly gameSetupService: GameSetupService = inject(GameSetupService);
    private readonly rungViewerAppService: RungViewerAppService = inject(RungViewerAppService);
    private readonly modalService: NgbModal = inject(NgbModal);
    private readonly router: Router = inject(Router);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

    ngOnInit(): void {
        if (!this.hasRungs()) {
            this.router.navigate(["setup"], {
                relativeTo: this.activatedRoute.parent,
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
            this.modalService.open(this.confirmExitContent, {
                centered: true,
            });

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
}
