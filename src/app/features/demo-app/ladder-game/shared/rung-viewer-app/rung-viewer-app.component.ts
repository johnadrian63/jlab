// import "../../../assets/scss/global/rung-viewer-app.scss";
import { isUndefined } from "lodash-es";
import { Component, ViewChild, Input, OnInit, OnDestroy, Output, EventEmitter, inject, } from "@angular/core";
import { finalize } from "rxjs/operators";
import { NgStyle } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgbModal, } from "@ng-bootstrap/ng-bootstrap";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPlayCircle, faArrowAltCircleLeft, faXmark, faTable, faPenToSquare } from "@fortawesome/free-solid-svg-icons";

import { Rung, RungLegData } from "../../model/types/rung";
import { RungViewerAppService } from "./rung-viewer-app.service";
import { Leg, RungContainer } from "../../shared/rung-generator/rung-util";
import { RungGeneratorService } from "./../rung-generator/rung-generator.service";
import { RungGeneratorComponent } from "../rung-generator/rung-generator.component";
import { IdeogramDisplayComponent } from "../ideogram-picker/ideogram-display/ideogram-display.component";

@Component({
    selector: "app-rung-viewer-app",
    templateUrl: "./rung-viewer-app.component.html",
    styleUrl: "./rung-viewer-app.component.css",
    imports: [
        NgStyle,
        RouterModule,
        FaIconComponent,
        RungGeneratorComponent,
        IdeogramDisplayComponent,
    ],
})
export class RungViewerAppComponent implements OnInit, OnDestroy {
    @ViewChild("gameResultContent", { static: false }) public gameResultContent!: NgbModal;
    @Input() rungId!: number;
    @Input() hashKey!: string;
    @Input() accountId!: number;
    @Input() legs: Leg[] = [];
    @Input() rungs!: RungContainer[];
    @Output() onBack = new EventEmitter();
    @Output() onCompleted: EventEmitter<undefined> = new EventEmitter<undefined>();

    public readonly playIcon = faPlayCircle;
    public readonly backIcon = faArrowAltCircleLeft;
    public readonly closeIcon = faXmark;
    public readonly resultIcon = faTable;
    public readonly editIcon = faPenToSquare;

    private showRung: boolean = true;
    private initialized: boolean = false;
    private readonly rungViewerAppService: RungViewerAppService = inject(RungViewerAppService);
    private readonly rungGeneratorService: RungGeneratorService = inject(RungGeneratorService);
    private readonly modalService: NgbModal = inject(NgbModal);

    ngOnInit() {
        this.initialize();
    }

    ngOnDestroy() {
        this.rungViewerAppService.setPlaying(false);
        this.rungViewerAppService.setCompleted(false);
    }

    private initialize(): void {
        if (this.legs && this.rungs) {
            this.rungViewerAppService
                .initializeByRungs(this.legs, this.rungs)
                .pipe(
                    finalize(() => {
                        this.setInitialized(true);
                    })
                ).subscribe();
        }
    }

    setInitialized(initialized: boolean): void {
        this.initialized = initialized;
    }

    isInitialized(): boolean {
        return this.initialized;
    }

    isStarting(): boolean {
        return this.rungViewerAppService.isStarting();
    }

    hasRungLegData(): boolean {
        return this.rungViewerAppService.hasRungLegData();
    }

    isEmpty(): boolean {
        return this.rungViewerAppService.isEmpty();
    }

    isUnvailable(): boolean {
        return this.rungViewerAppService.isUnvailable();
    }

    getRungLegData(): RungLegData | undefined {
        return this.rungViewerAppService.getRungLegData();
    }

    getRung(): Rung | undefined {
        return this.rungViewerAppService.getRung();
    }

    getRungId(): number | undefined {
        return this.rungViewerAppService.getRungId();
    }

    getRungNodes(): RungContainer[] | undefined {
        return this.rungViewerAppService.getRungNodes();
    }

    getLegs(): Leg[] | undefined {
        return this.rungViewerAppService.getLegs();
    }

    getFilteredLegs(): Leg[] | undefined {
        return this.getLegs()?.filter((leg) => {
            return leg?.name || leg?.bet;
        });
    }

    hasAvailableLegs(): boolean {
        return this.getFilteredLegs()!.length > 0;
    }

    isStarted(): boolean {
        return this.rungViewerAppService.isStarted();
    }

    isCompleted(): boolean {
        return this.rungViewerAppService.isCompleted();
    }

    getHashKey(): string {
        return this.hashKey;
    }

    getAccountId(): number {
        return this.accountId;
    }

    shouldShowRung(): boolean {
        return this.showRung;
    }

    hasAccountId(): boolean {
        return !isUndefined(this.accountId);
    }

    isPlaying(): boolean {
        return this.rungViewerAppService.isPlaying();
    }

    goBack(): void {
        this.onBack.emit(undefined);
    }

    openResult(): void {
        this.modalService.open(this.gameResultContent, {
            centered: true,
        });
    }

    completed(): void {
        this.onCompleted.emit();
        this.rungViewerAppService.setPlaying(false);
        this.rungViewerAppService.setCompleted(true);
        if (this.hasAvailableLegs()) {
            this.openResult();
        }
    }

    onPlay(): void {
        this.play();
    }

    play(): void {
        this.rungGeneratorService.play();
        this.rungViewerAppService.setPlaying(true);
        this.rungViewerAppService.setCompleted(false);
    }
}
