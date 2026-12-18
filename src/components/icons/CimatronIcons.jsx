/* custom tooling icons, drawn on a 48px grid */
const toolIcon = (d) =>
  function ToolIcon(props) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };

// two mold halves, sprue and part cavity
export const MoldIcon = toolIcon("M6 8h15v6h6V8h15v14H6zM6 27h12v5q6 5 12 0v-5h12v13H6zM24 3v11M12 15h.01M36 15h.01");
// punch plate, shaped punches, strip and die block
export const PressIcon = toolIcon("M8 5h32v7H8zM14 12v13l5-4v-9M29 12v12h6V12M4 30h40M8 36h9v7H8zM23 36h17v7H23z");
// ball-nose cutter following a 3D surface
export const CamIcon = toolIcon("M17 4h14v8H17zM19 12v14a5 5 0 0 0 10 0V12M19 17l10 5M19 24l10 5M4 40c8-10 14 6 22-1s12-6 18-3");
// electrode in holder, sparking against the workpiece
export const ElectrodeIcon = toolIcon("M12 4h24v8H12zM18 12v8l3 8h6l3-8v-8M24 31v5M16 31l-4 4M32 31l4 4M6 38h12q6 7 12 0h12v6H6z");