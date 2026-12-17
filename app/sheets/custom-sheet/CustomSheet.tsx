"use client";

import { useState } from "react";
import { useBusMaster } from "../../components/BusMasterProvider";
import KeyedSheetWorkspace from "../../components/KeyedSheetWorkspace";
import { TextField } from "../../ui";
import { customSheetDefinition } from "./definition";
import { CustomSheetPaper } from "./CustomSheetPaper";
import styles from "./CustomSheet.module.css";


export default function CustomSheet() {
  const { cleaningBuses, ready: busReady } = useBusMaster();
  const [sheetReady, setSheetReady] = useState(false);
  return <>
    <KeyedSheetWorkspace
      definition={customSheetDefinition} paperLabel="Custom Sheet paper preview"
      marker={false} onReady={setSheetReady}
      blankPrintLabel="Print blank form"
      renderControls={({ value, onChange, disabled }) => <TextField className={styles.headerField}
        label="Sheet header" placeholder="Type any heading" value={value.header} isDisabled={disabled}
        onChange={(header) => onChange({ ...value, header })} />}
      describeHistory={(value) => ({ title: value.header || "Untitled sheet", meta: value.date || "Undated" })}
      renderPaper={({ value, blank }) => <CustomSheetPaper data={value} busNumbers={cleaningBuses()} blank={blank} />}
    />
    {sheetReady && busReady && <div id="print-ready" aria-hidden="true" style={{ display: "none" }} />}
  </>;
}
