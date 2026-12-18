import {
    DataDisplayText,
    DataDisplayLink,
    DataDisplayButton,
    DataDisplayNumber,
    DataDisplayTextbox,
    DataDisplaySelection,
    DataDisplayDateTime,
    DataDisplayThumbnail,
    DataDisplayRadioButton,
    DataDisplayCheckboxComponent,
} from "../table-builder/component";

export interface IDataDisplayVisitor<T> {
    visitText(component: DataDisplayText): T;
    visitRadioButton(component: DataDisplayRadioButton): T;
    visitSelection(component: DataDisplaySelection): T;
    visitCheckbox(component: DataDisplayCheckboxComponent): T;
    visitLink(component: DataDisplayLink): T;
    visitButton(component: DataDisplayButton): T;
    visitNumber(component: DataDisplayNumber): T;
    visitTextbox(component: DataDisplayTextbox): T;
    visitDateTime(component: DataDisplayDateTime): T;
    visitThumbnail(component: DataDisplayThumbnail): T;
}
