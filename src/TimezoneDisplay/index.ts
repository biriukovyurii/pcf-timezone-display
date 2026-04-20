import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { TimezoneDisplayApp } from "./TimezoneDisplayApp";
import { AppProps, ComponentConfig } from "./types";
import { parseConfig } from "./utils/configUtils";
import { extractUtcMoment } from "./utils/dateTimeUtils";
import { TIMEZONE_LIST } from "./utils/timezoneList";
import * as React from "react";

const ALL_TIMEZONE_IDS = new Set<string>(TIMEZONE_LIST.map(tz => tz.ianaId));

export class TimezoneDisplay implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const config: ComponentConfig = parseConfig(context, ALL_TIMEZONE_IDS);
        const utcMoment = extractUtcMoment(context.parameters.dateTimeField);
        const allocatedWidth = context.mode.allocatedWidth ?? 400;
        const allocatedHeight = context.mode.allocatedHeight ?? 300;

        // Field DisplayName from bound attribute metadata; falls back inside the table.
        const fieldAttrs = context.parameters.dateTimeField.attributes as
            | { DisplayName?: string }
            | undefined;
        const fieldDisplayName = fieldAttrs?.DisplayName;

        const props: AppProps = {
            utcMoment,
            config,
            allocatedWidth,
            allocatedHeight,
            fieldDisplayName,
        };

        return React.createElement(TimezoneDisplayApp, props);
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // React cleanup is handled by the platform for virtual controls
    }
}
