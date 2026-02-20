sap.ui.require([
  "sap/m/App",
  "sap/m/Page",
  "sap/m/VBox",
  "sap/m/HBox",
  "sap/m/Toolbar",
  "sap/m/ToolbarSpacer",
  "sap/m/Title",
  "sap/m/Label",
  "sap/m/Input",
  "sap/m/Button",
  "sap/m/Panel",
  "sap/m/TextArea",
  "sap/m/Text",
  "sap/ui/core/HTML",
  "sap/ui/layout/cssgrid/CSSGrid"
], function (
  App,
  Page,
  VBox,
  HBox,
  Toolbar,
  ToolbarSpacer,
  Title,
  Label,
  Input,
  Button,
  Panel,
  TextArea,
  Text,
  HTML,
  CSSGrid
) {
  "use strict";

  const SAMPLE_DATA = [
    {
      id: "100",
      managerId: null,
      orgUnit: "BOARD HR",
      title: "HUMAN RESOURCES DIRECTOR II",
      positionId: "20001576",
      incumbentName: "Manuela Leanna Mayberry",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AG25",
      multipleManagersCount: 0,
      statusAccent: "blue"
    },
    {
      id: "101",
      managerId: "100",
      orgUnit: "HUMAN RESOURCES",
      title: "HUMAN RESOURCES DIRECTOR II",
      positionId: "60020907",
      incumbentName: "Manuela Leanna Mayberry",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AG25",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "102",
      managerId: "100",
      orgUnit: "BOARD HR-A",
      title: "BOARD HR-A",
      positionId: "21008020",
      incumbentName: "Multiple Managers (2)",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "n/a",
      gradeCode: "",
      multipleManagersCount: 2,
      statusAccent: "yellow"
    },
    {
      id: "103",
      managerId: "101",
      orgUnit: "PROGRAM",
      title: "PROGRAM MANAGER II",
      positionId: "60020916",
      incumbentName: "No Incumbent",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "n/a",
      gradeCode: "AH50",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "104",
      managerId: "101",
      orgUnit: "PROGRAM",
      title: "PROGRAM ASSISTANT",
      positionId: "60016114",
      incumbentName: "Elisha Ina Parker",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AH30",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "105",
      managerId: "101",
      orgUnit: "HUMAN RESOURCES",
      title: "HUMAN RESOURCES MANAGER I",
      positionId: "60016116",
      incumbentName: "Virgina Houser",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AG10",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "106",
      managerId: "105",
      orgUnit: "HUMAN RESOURCES",
      title: "HR SPECIALIST",
      positionId: "60021001",
      incumbentName: "Taylor Burke",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Covered",
      gradeCode: "AG08",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "107",
      managerId: "105",
      orgUnit: "HUMAN RESOURCES",
      title: "HR TECHNICIAN",
      positionId: "60021002",
      incumbentName: "Avery Lang",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "n/a",
      gradeCode: "AG06",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "108",
      managerId: "106",
      orgUnit: "HUMAN RESOURCES",
      title: "HR ASSISTANT",
      positionId: "60021003",
      incumbentName: "Jordan Hall",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AG05",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "109",
      managerId: "106",
      orgUnit: "HUMAN RESOURCES",
      title: "BENEFITS ANALYST",
      positionId: "60021004",
      incumbentName: "Robin Tate",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Covered",
      gradeCode: "AG09",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "110",
      managerId: "109",
      orgUnit: "HUMAN RESOURCES",
      title: "BENEFITS ASSOCIATE",
      positionId: "60021005",
      incumbentName: "Dylan York",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "n/a",
      gradeCode: "AG07",
      multipleManagersCount: 0,
      statusAccent: "yellow"
    },
    {
      id: "111",
      managerId: "999",
      orgUnit: "FINANCE",
      title: "FINANCE CONTROLLER",
      positionId: "60030001",
      incumbentName: "Riley Stone",
      employmentType: "CLASSIFIED FTE",
      retireeType: "n/a",
      grievanceStatus: "Non-Covered",
      gradeCode: "AF40",
      multipleManagersCount: 0,
      statusAccent: "neutral"
    }
  ];

  const state = {
    nodesById: new Map(),
    childrenById: new Map(),
    roots: [],
    selectedId: null,
    cycleIds: new Set(),
    baseWarnings: []
  };

  const controls = {
    peopleInput: null,
    titleInput: null,
    dataInput: null,
    errorText: null,
    warningText: null,
    flipbookBox: null,
    detailBox: null
  };

  function normalizeNode(raw, idx) {
    const id = String(raw.id ?? raw.positionId ?? idx + 1);
    const managerIdRaw = raw.managerId ?? raw.parentId ?? null;
    const managerId = managerIdRaw === null || managerIdRaw === undefined || managerIdRaw === "" ? null : String(managerIdRaw);

    const parsedCount = Number.parseInt(raw.multipleManagersCount ?? "0", 10);
    const multipleManagersCount = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 0;

    const node = {
      id,
      managerId,
      orgUnit: String(raw.orgUnit ?? raw.department ?? ""),
      title: String(raw.title ?? "n/a"),
      positionId: String(raw.positionId ?? raw.employeeId ?? raw.id ?? ""),
      incumbentName: String(raw.incumbentName ?? raw.name ?? "No Incumbent"),
      employmentType: String(raw.employmentType ?? "n/a"),
      retireeType: String(raw.retireeType ?? "n/a"),
      grievanceStatus: String(raw.grievanceStatus ?? "n/a"),
      gradeCode: String(raw.gradeCode ?? ""),
      multipleManagersCount,
      statusAccent: String(raw.statusAccent ?? "")
    };

    if (!["blue", "yellow", "neutral"].includes(node.statusAccent)) {
      node.statusAccent = node.managerId ? "yellow" : "blue";
    }

    return node;
  }

  function compareByTitleThenName(aId, bId) {
    const a = state.nodesById.get(aId);
    const b = state.nodesById.get(bId);
    return `${a.title}|${a.incumbentName}`.localeCompare(`${b.title}|${b.incumbentName}`);
  }

  function detectCycles() {
    const visiting = new Set();
    const visited = new Set();
    const cycleIds = new Set();

    function dfs(nodeId) {
      if (visiting.has(nodeId)) {
        cycleIds.add(nodeId);
        return;
      }
      if (visited.has(nodeId)) {
        return;
      }

      visiting.add(nodeId);
      for (const childId of state.childrenById.get(nodeId) || []) {
        if (visiting.has(childId)) {
          cycleIds.add(nodeId);
          cycleIds.add(childId);
        } else {
          dfs(childId);
        }
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
    }

    for (const nodeId of state.nodesById.keys()) {
      if (!visited.has(nodeId)) {
        dfs(nodeId);
      }
    }

    return cycleIds;
  }

  function loadGraphFromNodes(nodes) {
    state.nodesById = new Map(nodes.map((node) => [node.id, node]));
    state.childrenById = new Map();

    for (const node of nodes) {
      state.childrenById.set(node.id, []);
    }

    const warnings = [];

    for (const node of nodes) {
      if (node.managerId && state.nodesById.has(node.managerId)) {
        state.childrenById.get(node.managerId).push(node.id);
      } else if (node.managerId && !state.nodesById.has(node.managerId)) {
        warnings.push(`Missing manager for ${node.title} (${node.id}); treated as root.`);
      }
    }

    for (const childIds of state.childrenById.values()) {
      childIds.sort(compareByTitleThenName);
    }

    state.roots = nodes
      .filter((node) => !node.managerId || !state.nodesById.has(node.managerId))
      .map((node) => node.id)
      .sort(compareByTitleThenName);

    state.baseWarnings = warnings;
    state.cycleIds = detectCycles();
    if (state.cycleIds.size > 0) {
      state.baseWarnings.push(`Cycle detected for node(s): ${Array.from(state.cycleIds).sort().join(", ")}. Cycle edges are skipped.`);
    }
  }

  function buildVisibleNodesAndWarnings() {
    const visible = [];
    const runtimeWarnings = [];
    const visited = new Set();

    function walk(nodeId, depth, stack) {
      if (stack.has(nodeId) || visited.has(nodeId)) {
        return;
      }

      stack.add(nodeId);
      visited.add(nodeId);
      visible.push({ id: nodeId, depth });

      for (const childId of state.childrenById.get(nodeId) || []) {
        if (!state.cycleIds.has(childId)) {
          walk(childId, depth + 1, stack);
        }
      }

      stack.delete(nodeId);
    }

    for (const rootId of state.roots) {
      if (!state.cycleIds.has(rootId)) {
        walk(rootId, 0, new Set());
      }
    }

    const detached = Array.from(state.nodesById.keys())
      .filter((id) => !visited.has(id))
      .sort(compareByTitleThenName);

    for (const nodeId of detached) {
      if (state.cycleIds.has(nodeId)) {
        continue;
      }
      runtimeWarnings.push(`Detached node ${nodeId} rendered as standalone root.`);
      walk(nodeId, 0, new Set());
    }

    return { visible, runtimeWarnings };
  }

  function buildManagerPages(visibleNodes, pageSize) {
    const visibleIds = new Set(visibleNodes.map((entry) => entry.id));
    const childSlotsPerPage = Math.max(pageSize - 1, 0);
    const pages = [];

    for (const entry of visibleNodes) {
      const managerId = entry.id;
      const visibleDirectReports = (state.childrenById.get(managerId) || []).filter((childId) => visibleIds.has(childId));

      if (childSlotsPerPage === 0 || visibleDirectReports.length === 0) {
        pages.push({ managerId, reportIds: [], continuationIndex: 1, continuationTotal: 1 });
        continue;
      }

      for (let i = 0; i < visibleDirectReports.length; i += childSlotsPerPage) {
        pages.push({
          managerId,
          reportIds: visibleDirectReports.slice(i, i + childSlotsPerPage),
          continuationIndex: Math.floor(i / childSlotsPerPage) + 1,
          continuationTotal: Math.ceil(visibleDirectReports.length / childSlotsPerPage)
        });
      }
    }

    return pages;
  }

  function createEmptyNote(text) {
    return new Text({ text }).addStyleClass("empty-note");
  }

  function selectNode(nodeId) {
    state.selectedId = nodeId;
    renderFromState();
  }

  function createOrgCardControl(nodeId, cardTypeClass) {
    const node = state.nodesById.get(nodeId);
    const isSelected = state.selectedId === nodeId;

    const accent = new VBox().addStyleClass(`card-accent ${node.statusAccent}`);

    const body = new VBox({
      items: [
        new Text({ text: node.title }).addStyleClass("org-title"),
        new Text({ text: node.positionId || "n/a" }).addStyleClass("org-line"),
        new Text({ text: node.incumbentName || "No Incumbent" }).addStyleClass("org-line"),
        new Text({ text: `Retiree Type: ${node.retireeType}` }).addStyleClass("org-line subtle"),
        new Text({ text: `Grievance Status: ${node.grievanceStatus}` }).addStyleClass("org-line subtle")
      ]
    }).addStyleClass("card-body");

    const meta = new VBox({
      items: [
        new Text({ text: node.gradeCode || "" }).addStyleClass("meta-grade"),
        new Text({ text: node.employmentType }).addStyleClass("meta-type")
      ]
    }).addStyleClass("card-meta");

    const row = new HBox({ items: [accent, body, meta] }).addStyleClass("org-card-row");

    const card = new VBox({ items: [row] }).addStyleClass(`org-card ${cardTypeClass} ${isSelected ? "is-selected" : ""}`);

    card.addEventDelegate({
      onAfterRendering: function () {
        const domRef = card.getDomRef();
        if (domRef) {
          domRef.setAttribute("tabindex", "0");
          domRef.setAttribute("role", "button");
          domRef.setAttribute("aria-label", `View details for ${node.title}`);
        }
      }
    });

    card.attachBrowserEvent("click", function () {
      selectNode(nodeId);
    });

    card.attachBrowserEvent("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectNode(nodeId);
      }
    });

    return card;
  }

  function createDetailRow(label, value) {
    return new HBox({
      items: [
        new Text({ text: `${label}:` }).addStyleClass("detail-key"),
        new Text({ text: ` ${value}` })
      ]
    }).addStyleClass("detail-row");
  }

  function renderDetailPanel() {
    controls.detailBox.removeAllItems();

    const node = state.selectedId ? state.nodesById.get(state.selectedId) : null;
    if (!node) {
      controls.detailBox.addItem(createEmptyNote("Select a box to view more information."));
      return;
    }

    const parentTitle = node.managerId && state.nodesById.has(node.managerId)
      ? state.nodesById.get(node.managerId).title
      : "None";
    const childCount = (state.childrenById.get(node.id) || []).length;

    controls.detailBox.addItem(createDetailRow("Org Unit", node.orgUnit || "n/a"));
    controls.detailBox.addItem(createDetailRow("Title", node.title));
    controls.detailBox.addItem(createDetailRow("Position ID", node.positionId || "n/a"));
    controls.detailBox.addItem(createDetailRow("Incumbent", node.incumbentName || "No Incumbent"));
    controls.detailBox.addItem(createDetailRow("Employment Type", node.employmentType));
    controls.detailBox.addItem(createDetailRow("Retiree Type", node.retireeType));
    controls.detailBox.addItem(createDetailRow("Grievance Status", node.grievanceStatus));
    controls.detailBox.addItem(createDetailRow("Grade Code", node.gradeCode || "n/a"));
    controls.detailBox.addItem(createDetailRow("Manager", parentTitle));
    controls.detailBox.addItem(createDetailRow("Direct Reports", String(childCount)));
    controls.detailBox.addItem(createDetailRow("Multiple Managers", String(node.multipleManagersCount)));
  }

  function renderPageControl(managerPage, pageIndex, totalPages, title) {
    const managerNode = state.nodesById.get(managerPage.managerId);
    const continuationLabel = managerPage.continuationTotal > 1
      ? ` (continued ${managerPage.continuationIndex}/${managerPage.continuationTotal})`
      : "";

    const header = new HBox({
      justifyContent: "SpaceBetween",
      alignItems: "End",
      items: [
        new Text({ text: `${title}${continuationLabel}` }).addStyleClass("page-title"),
        new Text({ text: `Page ${pageIndex + 1} of ${totalPages}` }).addStyleClass("page-number")
      ]
    }).addStyleClass("page-header");

    const managerWrap = new HBox({
      items: [createOrgCardControl(managerPage.managerId, "manager-card")]
    }).addStyleClass("manager-wrap");

    if (managerNode.multipleManagersCount > 0) {
      managerWrap.addItem(
        new VBox({
          items: [
            new Text({ text: managerNode.orgUnit || managerNode.title }).addStyleClass("branch-title"),
            new Text({ text: `Multiple Managers (${managerNode.multipleManagersCount})` }).addStyleClass("branch-copy")
          ]
        }).addStyleClass("branch-card")
      );
    }

    const stage = new VBox({ items: [managerWrap] }).addStyleClass("manager-stage");

    if (managerPage.reportIds.length > 0) {
      const reportsSection = new VBox().addStyleClass("reports-section");
      reportsSection.addItem(new HTML({ content: '<div class="reports-bus" aria-hidden="true"></div>' }));

      const reportsGrid = new CSSGrid({
        gridTemplateColumns: "repeat(2, minmax(320px, 1fr))",
        gridGap: "12px 14px"
      }).addStyleClass("reports-grid");

      for (const reportId of managerPage.reportIds) {
        const reportCell = new VBox({
          items: [createOrgCardControl(reportId, "report-card")]
        }).addStyleClass("report-item");
        reportsGrid.addItem(reportCell);
      }

      reportsSection.addItem(reportsGrid);
      stage.addItem(reportsSection);
    } else {
      stage.addItem(createEmptyNote("No visible direct reports for this manager on this page."));
    }

    return new VBox({ items: [header, stage] }).addStyleClass("flipbook-page");
  }

  function renderFromState() {
    controls.errorText.setText("");
    controls.warningText.setText("");

    const pageSize = Number.parseInt(controls.peopleInput.getValue(), 10);
    if (!Number.isFinite(pageSize) || pageSize < 1) {
      controls.errorText.setText("People per page must be a number greater than 0.");
      return;
    }

    controls.flipbookBox.removeAllItems();

    if (state.nodesById.size === 0) {
      controls.flipbookBox.addItem(createEmptyNote("No nodes to render. Add data and render again."));
      renderDetailPanel();
      return;
    }

    const result = buildVisibleNodesAndWarnings();
    const visible = result.visible;
    const runtimeWarnings = result.runtimeWarnings;

    if (!state.selectedId || !state.nodesById.has(state.selectedId)) {
      state.selectedId = visible.length > 0 ? visible[0].id : null;
    }

    const title = controls.titleInput.getValue().trim() || "Organization Chartbook";
    const pages = buildManagerPages(visible, pageSize);

    if (pages.length === 0) {
      controls.flipbookBox.addItem(createEmptyNote("No visible nodes for the current state."));
    } else {
      for (let i = 0; i < pages.length; i += 1) {
        controls.flipbookBox.addItem(renderPageControl(pages[i], i, pages.length, title));
      }
    }

    const allWarnings = [...state.baseWarnings, ...runtimeWarnings];
    controls.warningText.setText(allWarnings.join(" "));

    renderDetailPanel();
  }

  function loadFromInputAndRender() {
    controls.errorText.setText("");
    controls.warningText.setText("");

    let raw;
    try {
      raw = JSON.parse(controls.dataInput.getValue());
    } catch (_error) {
      controls.errorText.setText("Invalid JSON. Provide a valid JSON array of nodes.");
      return;
    }

    if (!Array.isArray(raw)) {
      controls.errorText.setText("Input must be a JSON array.");
      return;
    }

    const nodes = raw
      .filter((item) => item && typeof item === "object")
      .map((item, idx) => normalizeNode(item, idx));

    if (nodes.length === 0) {
      state.nodesById = new Map();
      state.childrenById = new Map();
      state.roots = [];
      state.selectedId = null;
      state.baseWarnings = [];
      controls.flipbookBox.removeAllItems();
      controls.flipbookBox.addItem(createEmptyNote("No nodes to render. Add data and render again."));
      renderDetailPanel();
      return;
    }

    loadGraphFromNodes(nodes);

    if (!state.selectedId || !state.nodesById.has(state.selectedId)) {
      state.selectedId = state.roots[0] || nodes[0].id;
    }

    renderFromState();
  }

  function buildUi() {
    controls.peopleInput = new Input({ value: "10", type: "Number", width: "7rem" });
    controls.titleInput = new Input({ value: "Organization Chartbook", width: "18rem" });
    controls.dataInput = new TextArea({ rows: 11, width: "100%" });
    controls.errorText = new Text({ text: "" }).addStyleClass("errorText");
    controls.warningText = new Text({ text: "" }).addStyleClass("warningText");
    controls.flipbookBox = new VBox().addStyleClass("flipbook-pages");
    controls.detailBox = new VBox().addStyleClass("detail-list");

    const headerToolbar = new Toolbar({
      content: [
        new Title({ text: "Org Chart Flipbook" }),
        new ToolbarSpacer(),
        new Button({
          text: "Print Flipbook",
          type: "Emphasized",
          press: function () {
            window.print();
          }
        })
      ]
    }).addStyleClass("app-controls sectionPanel");

    const controlsPanel = new Panel({
      headerText: "Flipbook Controls",
      content: [
        new HBox({
          wrap: "Wrap",
          items: [
            new VBox({ items: [new Label({ text: "People per page" }), controls.peopleInput] }).addStyleClass("sapUiSmallMarginEnd"),
            new VBox({ items: [new Label({ text: "Title" }), controls.titleInput] }).addStyleClass("sapUiSmallMarginEnd"),
            new VBox({
              justifyContent: "End",
              items: [new Button({ text: "Apply Layout", press: renderFromState })]
            })
          ]
        })
      ]
    }).addStyleClass("app-controls sectionPanel");

    const dataPanel = new Panel({
      headerText: "Org Data",
      content: [
        new Text({ text: "Paste JSON array of nodes. Legacy schema is supported." }),
        controls.dataInput,
        new HBox({
          wrap: "Wrap",
          items: [
            new Button({
              text: "Load Sample",
              press: function () {
                controls.dataInput.setValue(JSON.stringify(SAMPLE_DATA, null, 2));
                state.selectedId = null;
                loadFromInputAndRender();
              }
            }).addStyleClass("sapUiTinyMarginTop sapUiTinyMarginEnd"),
            new Button({
              text: "Render Flipbook",
              type: "Emphasized",
              press: function () {
                state.selectedId = null;
                loadFromInputAndRender();
              }
            }).addStyleClass("sapUiTinyMarginTop")
          ]
        }),
        controls.errorText,
        controls.warningText
      ]
    }).addStyleClass("app-controls sectionPanel");

    const detailPanel = new Panel({
      headerText: "Details",
      content: [controls.detailBox]
    }).addStyleClass("app-controls detailPanel");

    const workspace = new HBox({
      items: [
        new VBox({ items: [controls.flipbookBox] }).addStyleClass("flipbookColumn"),
        detailPanel
      ]
    }).addStyleClass("workspace");

    const shell = new VBox({
      items: [headerToolbar, controlsPanel, dataPanel, workspace]
    }).addStyleClass("appShell");

    const page = new Page({ showHeader: false, content: [shell] });
    const app = new App({ pages: [page] });
    app.placeAt("content");
  }

  sap.ui.getCore().attachInit(function () {
    buildUi();
    controls.dataInput.setValue(JSON.stringify(SAMPLE_DATA, null, 2));
    loadFromInputAndRender();
  });
});
