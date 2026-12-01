/*
 * Генератор UML-диаграмм для проекта diplomForGpages.
 * Запуск: node build-uml.cjs
 * Результат: diplomForGpages-UML.drawio (12 страниц, draw.io / diagrams.net).
 */
const fs = require('node:fs');
const path = require('node:path');

const OUT = path.join(__dirname, 'diplomForGpages-UML.drawio');

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '&lt;br&gt;');

const FONT = 'fontFamily=Times New Roman;';
const TITLE = `text;html=1;align=left;verticalAlign=middle;${FONT}fontSize=20;fontStyle=1;`;
const SUBTITLE = `text;html=1;align=left;verticalAlign=middle;${FONT}fontSize=11;fontColor=#666666;`;
const FOOTER = `text;html=1;align=left;verticalAlign=middle;${FONT}fontSize=9;fontColor=#888888;`;

const ACTOR = `shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;${FONT}fontSize=11;`;
const USECASE = `ellipse;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;${FONT}fontSize=10;`;
const BOUNDARY = `rounded=0;whiteSpace=wrap;html=1;fillColor=none;strokeColor=#000000;verticalAlign=top;align=center;spacingTop=8;${FONT}fontSize=13;fontStyle=1;`;
const LINK = `edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=none;strokeColor=#666666;strokeWidth=1;`;
const NOTE = `shape=note;whiteSpace=wrap;html=1;size=14;verticalAlign=top;align=left;spacingLeft=8;spacingTop=6;fillColor=#fff2cc;strokeColor=#d6b656;${FONT}fontSize=10;`;

const CLASS_HEAD = (fill, stroke) =>
  `swimlane;html=1;fontStyle=1;align=center;verticalAlign=top;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;resizeLast=0;collapsible=1;marginBottom=0;rounded=0;shadow=0;strokeWidth=1;fillColor=${fill};swimlaneFillColor=#ffffff;strokeColor=${stroke};${FONT}fontSize=11;`;
const CLASS_ROW = `text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=top;spacingLeft=5;spacingRight=3;whiteSpace=wrap;overflow=hidden;rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;${FONT}fontSize=9;`;

const ACTION = `rounded=1;whiteSpace=wrap;html=1;arcSize=26;fillColor=#dae8fc;strokeColor=#6c8ebf;${FONT}fontSize=10;`;
const ACTION_DARK = `rounded=1;whiteSpace=wrap;html=1;arcSize=26;fillColor=#d5e8d4;strokeColor=#82b366;${FONT}fontSize=10;`;
const DECISION = `rhombus;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;${FONT}fontSize=9;`;
const START = `ellipse;html=1;shape=ellipse;fillColor=#000000;strokeColor=#000000;`;
const END = `ellipse;html=1;shape=endState;fillColor=#000000;strokeColor=#000000;`;
const FLOW = `edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;endArrow=open;endFill=1;strokeWidth=1;${FONT}fontSize=9;labelBackgroundColor=#ffffff;`;
const LIFELINE = `shape=umlLifeline;perimeter=lifelinePerimeter;whiteSpace=wrap;html=1;container=1;collapsible=0;recursiveResize=0;outlineConnect=0;size=40;${FONT}fontSize=11;`;
const MSG = `html=1;endArrow=block;endFill=1;labelBackgroundColor=#ffffff;${FONT}fontSize=10;`;
const RET = `html=1;dashed=1;endArrow=open;endFill=0;labelBackgroundColor=#ffffff;${FONT}fontSize=10;`;
const STATE = `rounded=1;whiteSpace=wrap;html=1;arcSize=18;fillColor=#dae8fc;strokeColor=#6c8ebf;${FONT}fontSize=10;align=center;`;
const STATE_WARN = `rounded=1;whiteSpace=wrap;html=1;arcSize=18;fillColor=#fff2cc;strokeColor=#d6b656;${FONT}fontSize=10;align=center;`;
const STATE_END = `rounded=1;whiteSpace=wrap;html=1;arcSize=18;fillColor=#f8cecc;strokeColor=#b85450;${FONT}fontSize=10;align=center;`;
const LANE = `rounded=0;whiteSpace=wrap;html=1;fillColor=#f7f7f7;strokeColor=#b0b0b0;verticalAlign=top;align=left;spacingLeft=10;spacingTop=6;${FONT}fontSize=12;fontStyle=1;`;

function vertex(id, value, style, x, y, w, h, parent = '1') {
  return `<mxCell id="${id}" value="${esc(value)}" style="${esc(style)}" parent="${parent}" vertex="1"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`;
}

function edge(id, value, style, source, target, points = null) {
  const pts = points && points.length
    ? `<Array as="points">${points
        .map((p) => `<mxPoint x="${p[0]}" y="${p[1]}"/>`)
        .join('')}</Array>`
    : '';
  return `<mxCell id="${id}" value="${esc(value)}" style="${esc(style)}" parent="1" edge="1" source="${source}" target="${target}"><mxGeometry relative="1" as="geometry">${pts}</mxGeometry></mxCell>`;
}

function lineEdge(id, value, style, sourcePoint, targetPoint) {
  return `<mxCell id="${id}" value="${esc(value)}" style="${esc(style)}" parent="1" edge="1"><mxGeometry relative="1" as="geometry"><mxPoint as="sourcePoint" x="${sourcePoint[0]}" y="${sourcePoint[1]}"/><mxPoint as="targetPoint" x="${targetPoint[0]}" y="${targetPoint[1]}"/></mxGeometry></mxCell>`;
}

let pageSeq = 0;
function page(name, width, height, cells) {
  pageSeq += 1;
  const id = `page-${pageSeq}`;
  return `  <diagram name="${esc(name)}" id="${id}">
    <mxGraphModel dx="${width}" dy="${height}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${width}" pageHeight="${height}" math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
${cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
}

function heading(cells, title, subtitle, width) {
  cells.push(vertex('title', title, TITLE, 40, 18, width - 80, 28));
  cells.push(vertex('subtitle', subtitle, SUBTITLE, 40, 50, width - 80, 20));
  cells.push(vertex('title-rule', '', 'line;strokeWidth=1;html=1;strokeColor=#cccccc;', 40, 76, width - 80, 1));
}

function footer(cells, width, text = 'diplomForGpages · HR-система кадрового учёта · 01.12.2026', y = 0) {
  cells.push(vertex('footer', text, FOOTER, 40, y, width - 80, 16));
}

function umlClass(id, title, rows, x, y, w, fill = '#dae8fc', stroke = '#6c8ebf') {
  const rowH = 20;
  const header = 28;
  const h = header + rows.length * rowH + 6;
  const cells = [
    vertex(id, `<b>${esc(title)}</b>`, CLASS_HEAD(fill, stroke), x, y, w, h),
  ];
  rows.forEach((row, index) => {
    cells.push(
      vertex(
        `${id}-r${index}`,
        row,
        CLASS_ROW,
        0,
        header + index * rowH,
        w,
        rowH,
        id,
      ),
    );
  });
  return { cells, h };
}

function classSet(cells, id, title, rows, x, y, w, fill, stroke) {
  const result = umlClass(id, title, rows, x, y, w, fill, stroke);
  cells.push(...result.cells);
  return result;
}

function lane(cells, id, title, x, y, w, h) {
  cells.push(vertex(id, title, LANE, x, y, w, h));
}

/* ------------------------------------------------------------------ */
/* 1. Use cases                                                       */
/* ------------------------------------------------------------------ */
function useCasePage() {
  const cells = [];
  const W = 1800;
  const H = 1120;
  heading(
    cells,
    'Варианты использования',
    'Роли: администратор, HR-специалист, руководитель, сотрудник. Границы доступа проверяет API.',
    W,
  );

  cells.push(
    vertex('uc-boundary', 'HR-система «Кадровый учёт»', BOUNDARY, 300, 95, 1200, 650),
  );

  const actors = [
    ['uc-admin', 'Администратор', 100, 150],
    ['uc-hr', 'HR-специалист', 100, 400],
    ['uc-manager', 'Руководитель', 1580, 200],
    ['uc-employee', 'Сотрудник', 1580, 500],
  ];
  actors.forEach(([id, label, x, y]) => {
    cells.push(vertex(id, label, ACTOR, x, y, 50, 80));
  });
  cells.push(vertex('uc-user', 'Пользователь\n(общие сценарии)', ACTOR, 620, 650, 50, 80));

  const cases = [
    ['uc-1', 'Вход и смена пароля', 350, 135],
    ['uc-2', 'Карточки сотрудников', 350, 225],
    ['uc-3', 'Справочники', 350, 315],
    ['uc-4', 'Кадровые события', 350, 405],
    ['uc-5', 'Пользователи и роли', 350, 495],
    ['uc-6', 'Журнал действий', 350, 585],
    ['uc-7', 'Табель', 690, 135],
    ['uc-8', 'Заявка на отсутствие', 690, 225],
    ['uc-9', 'Согласование отсутствия', 690, 315],
    ['uc-10', 'Больничный', 690, 405],
    ['uc-11', 'Остатки отпусков', 690, 495],
    ['uc-12', 'Дашборд и уведомления', 690, 585],
    ['uc-13', 'Проекты и команда', 1030, 135],
    ['uc-14', 'Постановка задач', 1030, 225],
    ['uc-15', 'Выполнение задач', 1030, 315],
    ['uc-16', 'Загрузка', 1030, 405],
    ['uc-17', 'Отчёты', 1030, 495],
    ['uc-18', 'Орг-структура', 1030, 585],
  ];
  cases.forEach(([id, label, x, y]) => {
    cells.push(vertex(id, label, USECASE, x, y, 260, 58));
  });

  const leftStyle = 'edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=none;strokeColor=#777777;strokeWidth=1;exitX=1;exitY=0.5;entryX=0;entryY=0.5;';
  const rightStyle = 'edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=none;strokeColor=#777777;strokeWidth=1;exitX=0;exitY=0.5;entryX=1;entryY=0.5;';
  const leftLinks = [
    ['uc-admin', 'uc-3', 190, 344],
    ['uc-admin', 'uc-4', 190, 434],
    ['uc-admin', 'uc-5', 190, 524],
    ['uc-admin', 'uc-6', 190, 614],
    ['uc-hr', 'uc-2', 440, 254],
    ['uc-hr', 'uc-3', 440, 344],
    ['uc-hr', 'uc-4', 440, 434],
  ];
  leftLinks.forEach(([source, target, sy, ty], index) => {
    cells.push(edge(`uc-left-${index}`, '', leftStyle, source, target, [[320, sy], [320, ty]]));
  });

  const rightLinks = [
    ['uc-manager', 'uc-13', 240, 164],
    ['uc-manager', 'uc-14', 240, 254],
    ['uc-manager', 'uc-18', 240, 614],
    ['uc-employee', 'uc-15', 540, 344],
    ['uc-employee', 'uc-16', 540, 434],
    ['uc-employee', 'uc-17', 540, 524],
  ];
  rightLinks.forEach(([source, target, sy, ty], index) => {
    cells.push(edge(`uc-right-${index}`, '', rightStyle, source, target, [[1530, sy], [1530, ty]]));
  });

  const centerStyle = 'edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=none;strokeColor=#777777;strokeWidth=1;exitX=1;exitY=0.5;entryX=0;entryY=0.5;';
  const centerLinks = [
    ['uc-7', 164],
    ['uc-8', 254],
    ['uc-9', 344],
    ['uc-10', 434],
    ['uc-11', 524],
    ['uc-12', 614],
  ];
  centerLinks.forEach(([target, ty], index) => {
    cells.push(edge(`uc-center-${index}`, '', centerStyle, 'uc-user', target, [[660, 690], [660, ty]]));
  });

  cells.push(
    vertex(
      'uc-note',
      'Центральная колонка — общие сценарии; конкретные права зависят от роли и области видимости (docs/ROLES.md). Администратор — всё; HR — кадры, справочники, табель, согласование, отчёты; руководитель — своя область и свои проекты; сотрудник — только свои данные.',
      NOTE,
      80,
      800,
      1640,
      80,
    ),
  );
  cells.push(
    vertex(
      'uc-note-2',
      'Согласование и утверждение: сотрудник → руководитель / HR / администратор; руководитель → HR / администратор; HR → только администратор. Свою заявку и свой табель может утвердить только администратор. HR и руководитель не создают заявки за других сотрудников.',
      NOTE,
      80,
      900,
      1640,
      90,
    ),
  );
  footer(cells, W, 'Диаграмма вариантов использования · diplomForGpages · 01.12.2026', H - 28);
  return page('1. Варианты использования', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 2. Class diagram: staff and HR                                     */
/* ------------------------------------------------------------------ */
function classStaffPage() {
  const cells = [];
  const W = 2250;
  const H = 1320;
  heading(
    cells,
    'Диаграмма классов: сотрудники и кадровый учёт',
    'Доменные модели из src/shared/types.ts; связи соответствуют правилам MSW-API.',
    W,
  );

  classSet(cells, 'cls-dept', 'Department', [
    'id: string',
    'name: string',
    'code: string',
    'parentId?: string | null',
    'headId?: string | null',
    'description?: string',
  ], 70, 140, 300);

  classSet(cells, 'cls-pos', 'Position', [
    'id: string',
    'name: string',
    'departmentId: string',
    'family: string',
    'grade: 1..4',
    'salaryMin: number',
    'salaryMax: number',
  ], 70, 430, 300);

  classSet(cells, 'cls-emp', 'Employee', [
    'id: string',
    'personnelNumber: string',
    'lastName / firstName / middleName',
    'birthDate / gender',
    'email / phone',
    'departmentId: string',
    'positionId: string',
    'managerId?: string | null',
    'hireDate / dismissalDate',
    'status: EmployeeStatus',
    'employmentType: full | part | contract',
    'salary: number',
    'education?: string',
    'notes?: string',
  ], 640, 120, 370);

  classSet(cells, 'cls-user', 'User', [
    'id: string',
    'email: string',
    'name: string',
    'role: Role',
    'employeeId?: string | null',
    'isActive: boolean',
    'mustChangePassword?: boolean',
    'lastLoginAt?: string | null',
  ], 1640, 120, 330);

  classSet(cells, 'cls-ts', 'Timesheet', [
    'employeeId: string',
    'month: YYYY-MM',
    'status: draft | submitted | approved',
    'overrides: Map<date, { code, hours }>',
    'normDays / normHours',
    'workedDays / totalHours',
  ], 1100, 430, 340);

  classSet(cells, 'cls-event', 'HrEvent', [
    'id: string',
    'employeeId: string',
    'type: HrEventType',
    'date: string',
    'title / description',
    'fromDepartmentId / toDepartmentId',
    'fromPositionId / toPositionId',
    'oldSalary / newSalary',
    'authorId?: string | null',
    'absenceId?: string | null',
  ], 70, 780, 360);

  classSet(cells, 'cls-abs', 'Absence', [
    'id: string',
    'employeeId: string',
    'type: AbsenceType',
    'startDate / endDate',
    'days: number',
    'workingDays? / calendarDays?',
    'status: pending | approved | rejected',
    'reason?: string',
    'approvedBy?: string | null',
    'confirmedAt / confirmedBy',
    'hasActiveTasks?: boolean',
  ], 530, 780, 400);

  classSet(cells, 'cls-vac', 'VacationBalance', [
    'id: string',
    'employeeId: string',
    'year: number',
    'entitlement: number',
    'carryover: number',
    'updatedAt: string',
  ], 1040, 600, 320);

  classSet(cells, 'cls-atd', 'AbsenceTaskDecision', [
    'id: string',
    'absenceId: string',
    'taskId: string',
    'action: keep | reassign',
    'fromEmployeeId: string',
    'toEmployeeId?: string | null',
    'comment?: string',
    'byUserId / at',
  ], 1450, 780, 360);

  classSet(cells, 'cls-notify', 'Notification', [
    'id: string',
    'userId: string',
    'type: NotificationType',
    'title / body',
    'link?: string',
    'createdAt: string',
    'readAt?: string | null',
  ], 1640, 430, 330);

  classSet(cells, 'cls-audit', 'AuditEntry', [
    'id: string',
    'at: string',
    'userId: string',
    'userName: string',
    'action: string',
    'entity / entityId',
    'details?: string',
  ], 1840, 780, 330);

  const rel = `edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=open;endFill=0;strokeWidth=1;${FONT}fontSize=9;labelBackgroundColor=#ffffff;`;
  cells.push(edge('rel-d-e1', '1    0..*', rel, 'cls-dept', 'cls-emp'));
  cells.push(edge('rel-d-p', '1    0..*', rel, 'cls-dept', 'cls-pos'));
  cells.push(edge('rel-e-u', '0..1    1', rel, 'cls-emp', 'cls-user'));
  cells.push(edge('rel-e-t', '1    0..*', rel.replace('endArrow=open', 'exitX=1;exitY=0.8;entryX=0;entryY=0.5;endArrow=open'), 'cls-emp', 'cls-ts', [[1050, 380], [1050, 507]]));
  cells.push(edge('rel-e-h', '1    0..*', rel, 'cls-emp', 'cls-event'));
  cells.push(edge('rel-e-a', '1    0..*', rel, 'cls-emp', 'cls-abs'));
  cells.push(edge('rel-e-v', '1    0..*', rel.replace('endArrow=open', 'exitX=1;exitY=0.8;entryX=1;entryY=0.5;endArrow=open'), 'cls-emp', 'cls-vac', [[1020, 380], [1460, 380], [1460, 700], [1360, 700]]));
  cells.push(edge('rel-a-d', '1    0..*', rel, 'cls-abs', 'cls-atd'));
  cells.push(edge('rel-u-n', '1    0..*', rel, 'cls-user', 'cls-notify'));
  cells.push(edge('rel-u-au', '1    0..*', rel, 'cls-user', 'cls-audit'));

  cells.push(
    vertex(
      'cls-note',
      'Статус сотрудника (active / probation / vacation / sick_leave / dismissed) — производный: при загрузке БД он пересчитывается по подтверждённым отсутствиям, поэтому не «залипает» после окончания отпуска или больничного.',
      NOTE,
      70,
      1160,
      1240,
      70,
    ),
  );
  cells.push(
    vertex(
      'cls-note-2',
      'Табель — вычисляемая сущность: день строится из календаря, отсутствий и ручных overrides. Отдельный класс показан для ясности; в БД ему соответствуют timesheet_entries и timesheet_statuses.',
      NOTE,
      1350,
      1160,
      620,
      90,
    ),
  );
  footer(cells, W, 'Диаграмма классов · кадровый учёт · diplomForGpages · 01.12.2026', H - 28);
  return page('2. Классы: кадровый учёт', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 3. Class diagram: projects and tasks                               */
/* ------------------------------------------------------------------ */
function classProjectPage() {
  const cells = [];
  const W = 1800;
  const H = 1100;
  heading(
    cells,
    'Диаграмма классов: проекты, назначения и задачи',
    'Связи проекта, команды и задач; задача всегда привязана к назначению сотрудника на проект.',
    W,
  );

  classSet(cells, 'p-project', 'Project', [
    'id: string',
    'code / name',
    'description?: string',
    'status: planning | active | paused | completed',
    'startDate / endDate',
    'managerId?: string | null',
    'managerName?: string | null',
    'color: string',
  ], 90, 150, 330);

  classSet(cells, 'p-assignment', 'Assignment', [
    'id: string',
    'projectId: string',
    'employeeId: string',
    'projectRole: string',
    'allocation: 0..100',
    'startDate / endDate',
    'overloadReason?: string',
  ], 600, 150, 340);

  classSet(cells, 'p-task', 'ProjectTask', [
    'id: string',
    'projectId: string',
    'employeeId: string',
    'title / description',
    'dueDate / originalDueDate',
    'estimateHours?: number | null',
    'status: todo | done',
    'createdById / createdByName',
    'createdAt / completedAt',
    'completionComment?: string',
    'completedById / completedByName',
    'carryCount: number',
    'carryHistory: TaskCarryEntry[]',
    'completionHistory: TaskCompletionEntry[]',
  ], 1120, 150, 420);

  classSet(cells, 'p-employee', 'Employee (ссылка)', [
    'id: string',
    'fullName',
    'departmentId: string',
    'status: EmployeeStatus',
    'полная модель — на предыдущей странице',
  ], 90, 640, 330, '#f5f5f5', '#888888');

  classSet(cells, 'p-carry', 'TaskCarryEntry', [
    'from: string',
    'to: string',
    'at: string',
  ], 1120, 700, 300, '#fff2cc', '#d6b656');

  classSet(cells, 'p-completion', 'TaskCompletionEntry', [
    'action: done | reopen',
    'comment: string',
    'at: string',
    'byId / byName',
  ], 1460, 700, 280, '#fff2cc', '#d6b656');

  const rel = `edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=open;endFill=0;strokeWidth=1;${FONT}fontSize=9;labelBackgroundColor=#ffffff;`;
  cells.push(edge('pr-p-a', '1    0..*', rel, 'p-project', 'p-assignment'));
  cells.push(edge('pr-e-a', '1    0..*', rel, 'p-employee', 'p-assignment'));
  cells.push(edge('pr-p-t', '1    0..*', rel, 'p-project', 'p-task'));
  cells.push(edge('pr-e-t', '1    0..*', rel, 'p-employee', 'p-task'));
  cells.push(edge('pr-t-c', '1    0..*', rel, 'p-task', 'p-carry'));
  cells.push(edge('pr-t-h', '1    0..*', rel, 'p-task', 'p-completion'));

  cells.push(
    vertex(
      'p-note',
      'Правила: менеджер проекта управляет командой и задачами только своих проектов; администратор может назначить сотрудника из любого подразделения; HR видит команду, но не назначает участников. Активные задачи блокируют увольнение, но не блокируют согласование отсутствия — по ним принимается решение keep/reassign.',
      NOTE,
      90,
      850,
      1650,
      100,
    ),
  );
  footer(cells, W, 'Диаграмма классов · проекты и задачи · diplomForGpages · 01.12.2026', H - 28);
  return page('3. Классы: проекты и табель', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 4. ER model                                                        */
/* ------------------------------------------------------------------ */
function erStaffPage() {
  const cells = [];
  const W = 1500;
  const H = 1400;
  heading(
    cells,
    'Модель данных (ER): кадровый блок',
    'Основные таблицы кадрового учёта и внешние ключи. Целевая схема PostgreSQL.',
    W,
  );

  classSet(cells, 'er-users', 'users', [
    'PK id: uuid',
    'email: varchar UNIQUE',
    'password_hash: varchar',
    'role: varchar',
    'FK employee_id: uuid UNIQUE',
    'is_active: boolean',
    'must_change_password: boolean',
    'last_login_at: timestamptz',
  ], 80, 300, 350, '#dae8fc', '#6c8ebf');

  classSet(cells, 'er-emp', 'employees', [
    'PK id: uuid',
    'personnel_number: varchar UNIQUE',
    'last_name / first_name / middle_name',
    'birth_date / gender',
    'email: varchar UNIQUE',
    'phone: varchar',
    'FK department_id: uuid',
    'FK position_id: uuid',
    'FK manager_id: uuid',
    'hire_date / dismissal_date',
    'status: varchar',
    'employment_type: varchar',
    'salary: numeric CHECK >= 0',
    'education / notes',
  ], 600, 300, 380, '#dae8fc', '#6c8ebf');

  classSet(cells, 'er-dept', 'departments', [
    'PK id: uuid',
    'name: varchar',
    'code: varchar UNIQUE',
    'FK parent_id: uuid',
    'FK head_id: uuid',
    'description: text',
  ], 600, 80, 380, '#d5e8d4', '#82b366');

  classSet(cells, 'er-pos', 'positions', [
    'PK id: uuid',
    'name: varchar',
    'FK department_id: uuid',
    'family: varchar',
    'grade: int CHECK 1..4',
    'salary_min / salary_max',
    'CHECK salary_min <= salary_max',
  ], 1080, 300, 340, '#d5e8d4', '#82b366');

  classSet(cells, 'er-abs', 'absences', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'type: varchar',
    'start_date / end_date',
    'days / working_days / calendar_days',
    'status: pending | approved | rejected',
    'reason: text',
    'approved_by: uuid',
    'confirmed_at / confirmed_by',
  ], 80, 800, 380, '#fff2cc', '#d6b656');

  classSet(cells, 'er-vac', 'vacation_balances', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'year: int',
    'entitlement: int',
    'carryover: int',
    'updated_at: timestamptz',
    'UNIQUE(employee_id, year)',
  ], 600, 800, 340, '#fff2cc', '#d6b656');

  classSet(cells, 'er-event', 'hr_events', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'type: varchar',
    'date: date',
    'title / description',
    'from/to_department_id',
    'from/to_position_id',
    'old_salary / new_salary',
    'author_id: uuid',
    'FK absence_id: uuid',
  ], 1080, 800, 340, '#ffe6cc', '#d79b00');

  classSet(cells, 'er-atd', 'absence_task_decisions', [
    'PK id: uuid',
    'FK absence_id: uuid',
    'FK task_id: uuid',
    'action: keep | reassign',
    'from_employee_id: uuid',
    'to_employee_id: uuid',
    'comment: text',
    'by_user_id / at',
  ], 80, 1120, 380, '#fff2cc', '#d6b656');

  const fk = 'edgeStyle=entityRelationEdgeStyle;rounded=0;html=1;endArrow=open;endFill=0;strokeWidth=1;' + FONT + 'fontSize=9;labelBackgroundColor=#ffffff;';
  cells.push(edge('er-s1', '1    0..1', fk, 'er-users', 'er-emp'));
  cells.push(edge('er-s2', '0..*    1', fk, 'er-emp', 'er-dept'));
  cells.push(edge('er-s3', '0..*    1', fk, 'er-emp', 'er-pos'));
  cells.push(edge('er-s4', '0..*    1', fk, 'er-abs', 'er-emp'));
  cells.push(edge('er-s5', '0..*    1', fk, 'er-vac', 'er-emp'));
  cells.push(edge('er-s6', '0..*    1', fk, 'er-event', 'er-emp'));
  cells.push(edge('er-s7', '0..*    1', fk, 'er-atd', 'er-abs'));

  cells.push(
    vertex(
      'er-note',
      'Самоссылки: departments.parent_id → departments.id, employees.manager_id → employees.id, departments.head_id → employees.id. Ограничения: CHECK(salary >= 0), CHECK(end_date >= start_date), UNIQUE(employee_id, year) в остатках. Для утверждённых отпусков — EXCLUDE USING gist с daterange.',
      NOTE,
      80,
      1320,
      1380,
      40,
    ),
  );
  footer(cells, W, 'ER-модель · кадровый блок · diplomForGpages · 01.12.2026', H - 28);
  return page('4.1 Модель данных: кадры', W, H, cells);
}

function erProjectPage() {
  const cells = [];
  const W = 1500;
  const H = 1100;
  heading(
    cells,
    'Модель данных (ER): проекты и табель',
    'Проектные таблицы и табель. Все employee_id ссылаются на employees.id (страница 4.1).',
    W,
  );

  classSet(cells, 'er-proj', 'projects', [
    'PK id: uuid',
    'code: varchar UNIQUE',
    'name: varchar',
    'description: text',
    'status: varchar',
    'start_date / end_date',
    'FK manager_id: uuid',
    'color: varchar',
  ], 540, 150, 360, '#dae8fc', '#6c8ebf');

  classSet(cells, 'er-assign', 'assignments', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'FK project_id: uuid',
    'project_role: varchar',
    'allocation: int CHECK 0..100',
    'start_date / end_date',
    'overload_reason: text',
  ], 80, 470, 360, '#d5e8d4', '#82b366');

  classSet(cells, 'er-task', 'project_tasks', [
    'PK id: uuid',
    'FK project_id: uuid',
    'FK employee_id: uuid',
    'title / description',
    'due_date / original_due_date',
    'estimate_hours: int',
    'status: todo | done',
    'created_by / created_at',
    'completed_at / completion_comment',
    'carry_count: int',
    'carry_history: jsonb',
    'completion_history: jsonb',
  ], 540, 470, 380, '#dae8fc', '#6c8ebf');

  classSet(cells, 'er-ts', 'timesheet_entries', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'date: date',
    'code: varchar',
    'hours: numeric',
    'is_override: boolean',
    'UNIQUE(employee_id, date)',
  ], 1060, 150, 360, '#dae8fc', '#6c8ebf');

  classSet(cells, 'er-tss', 'timesheet_statuses', [
    'PK id: uuid',
    'FK employee_id: uuid',
    'month: date',
    'status: draft | submitted | approved',
    'UNIQUE(employee_id, month)',
  ], 1060, 470, 360, '#dae8fc', '#6c8ebf');

  const fk = 'edgeStyle=entityRelationEdgeStyle;rounded=0;html=1;endArrow=open;endFill=0;strokeWidth=1;' + FONT + 'fontSize=9;labelBackgroundColor=#ffffff;';
  cells.push(edge('er-p1', '1    0..*', fk, 'er-proj', 'er-assign'));
  cells.push(edge('er-p2', '1    0..*', fk, 'er-proj', 'er-task'));
  cells.push(edge('er-p3', '1    0..*', fk, 'er-ts', 'er-tss', [[1440, 330], [1440, 450]]));

  cells.push(
    vertex(
      'er-p-note',
      'Задача создаётся только сотруднику, назначенному на проект; смена исполнителя проверяет назначение и отсутствие. Табель хранит ручные правки отдельно (is_override), а согласованные отсутствия вытесняют override за свои дни.',
      NOTE,
      80,
      900,
      1340,
      70,
    ),
  );
  cells.push(
    vertex(
      'er-p-note-2',
      'notifications (user_id → users.id) и audit_log (user_id → users.id) относятся к учётным записям и действиям пользователей; они описаны в docs/BACKEND.md.',
      NOTE,
      80,
      990,
      1340,
      50,
    ),
  );
  footer(cells, W, 'ER-модель · проекты и табель · diplomForGpages · 01.12.2026', H - 28);
  return page('4.2 Модель данных: проекты и табель', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 5. Component architecture                                          */
/* ------------------------------------------------------------------ */
function componentPage() {
  const cells = [];
  const W = 1800;
  const H = 1050;
  heading(
    cells,
    'Компонентная архитектура',
    'SPA на React + Vite; в демо API эмулирует MSW, в production — FastAPI + PostgreSQL.',
    W,
  );

  cells.push(
    vertex(
      'comp-browser',
      'Браузер пользователя',
      `rounded=0;whiteSpace=wrap;html=1;fillColor=#fafafa;strokeColor=#666666;verticalAlign=top;align=left;spacingLeft=10;spacingTop=6;${FONT}fontSize=12;fontStyle=1;`,
      40,
      110,
      940,
      760,
    ),
  );

  const comp = (id, label, x, y, w, h, fill = '#dae8fc', stroke = '#6c8ebf') =>
    vertex(
      id,
      label,
      `shape=component;whiteSpace=wrap;html=1;align=center;verticalAlign=middle;fillColor=${fill};strokeColor=${stroke};${FONT}fontSize=10;`,
      x,
      y,
      w,
      h,
    );

  cells.push(comp('comp-pages', 'Страницы\n(React Router, lazy)', 80, 170, 260, 80));
  cells.push(comp('comp-features', 'Фичи\n(формы, диалоги, guards)', 380, 170, 260, 80));
  cells.push(comp('comp-shared', 'Shared UI + lib\n(таблицы, meta, permissions)', 680, 170, 260, 80));
  cells.push(comp('comp-api', 'API-клиент\naxios + Bearer', 80, 310, 260, 80, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-query', 'TanStack Query\nкэш и инвалидация', 380, 310, 260, 80, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-store', 'Zustand\nauth + тема', 680, 310, 260, 80, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-msw', 'MSW Service Worker\n/api/v1 (демо)', 80, 470, 260, 90, '#fff2cc', '#d6b656'));
  cells.push(comp('comp-ls', 'localStorage\nhr-system-db-v1', 380, 470, 260, 90, '#fff2cc', '#d6b656'));
  cells.push(comp('comp-fallback', 'Fallback +\nвосстановление', 680, 470, 260, 90, '#f8cecc', '#b85450'));
  cells.push(comp('comp-excel', 'Excel / print\nwrite-excel-file', 80, 630, 260, 70, '#e1d5e7', '#9673a6'));
  cells.push(comp('comp-tests', 'Vitest +\nPlaywright', 380, 630, 260, 70, '#e1d5e7', '#9673a6'));

  cells.push(
    vertex(
      'comp-deploy',
      'Сборка и публикация',
      `rounded=0;whiteSpace=wrap;html=1;fillColor=#fafafa;strokeColor=#666666;verticalAlign=top;align=left;spacingLeft=10;spacingTop=6;${FONT}fontSize=12;fontStyle=1;`,
      1040,
      110,
      700,
      260,
    ),
  );
  cells.push(comp('comp-vite', 'Vite build\nTypeScript strict', 1080, 170, 280, 70, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-actions', 'GitHub Actions\nCI + deploy', 1400, 170, 280, 70, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-ghpages', 'GitHub Pages\n/diplomForGpages/', 1240, 270, 280, 70, '#dae8fc', '#6c8ebf'));

  cells.push(
    vertex(
      'comp-backend',
      'Целевой бэкенд (план)',
      `rounded=0;whiteSpace=wrap;html=1;fillColor=#fafafa;strokeColor=#666666;verticalAlign=top;align=left;spacingLeft=10;spacingTop=6;${FONT}fontSize=12;fontStyle=1;`,
      1040,
      430,
      700,
      440,
    ),
  );
  cells.push(comp('comp-fastapi', 'FastAPI + Uvicorn\n/api/v1, OpenAPI', 1080, 490, 280, 80, '#dae8fc', '#6c8ebf'));
  cells.push(comp('comp-auth', 'JWT + Argon2id\nRBAC / scoping', 1400, 490, 280, 80, '#dae8fc', '#6c8ebf'));
  cells.push(comp('comp-pg', 'PostgreSQL 16\nFK, CHECK, EXCLUDE', 1080, 630, 280, 80, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-alembic', 'Alembic\nмиграции', 1400, 630, 280, 80, '#d5e8d4', '#82b366'));
  cells.push(comp('comp-docker', 'Docker Compose\nNginx + API + БД', 1080, 750, 600, 70, '#fff2cc', '#d6b656'));

  const ar = `edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=block;endFill=1;strokeWidth=1;${FONT}fontSize=9;labelBackgroundColor=#ffffff;`;
  cells.push(edge('comp-a1', 'вызовы', ar, 'comp-pages', 'comp-api'));
  cells.push(edge('comp-a2', 'запросы', ar, 'comp-api', 'comp-msw'));
  cells.push(edge('comp-a3', 'данные', ar, 'comp-msw', 'comp-ls'));
  cells.push(edge('comp-a4', 'production: HTTPS', ar.replace('endArrow=block', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;endArrow=block'), 'comp-api', 'comp-fastapi', [[210, 430], [1220, 430], [1220, 490]]));
  cells.push(edge('comp-a5', 'SQLAlchemy', ar, 'comp-fastapi', 'comp-pg'));
  cells.push(edge('comp-a6', 'build', ar, 'comp-vite', 'comp-actions'));
  cells.push(edge('comp-a7', 'deploy', ar, 'comp-actions', 'comp-ghpages'));
  cells.push(edge('comp-a8', 'static assets', ar.replace('endArrow=block', 'exitX=0;exitY=0.5;entryX=1;entryY=0.5;endArrow=block'), 'comp-ghpages', 'comp-pages', [[1000, 305], [1000, 120], [360, 120], [360, 210]]));

  cells.push(
    vertex(
      'comp-note',
      'В демо-режиме VITE_USE_MOCKS=true: MSW перехватывает /api/v1 и хранит данные в localStorage. При VITE_USE_MOCKS=false axios идёт в FastAPI по VITE_API_URL; страницы и компоненты не меняются.',
      NOTE,
      1040,
      900,
      700,
      80,
    ),
  );
  footer(cells, W, 'Компонентная архитектура · diplomForGpages · 01.12.2026', H - 28);
  return page('5. Компонентная архитектура', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 6. Deployment                                                      */
/* ------------------------------------------------------------------ */
function deploymentPage() {
  const cells = [];
  const W = 1800;
  const H = 1000;
  heading(
    cells,
    'Диаграмма развёртывания',
    'Текущий демо-контур на GitHub Pages и целевой контур с FastAPI + PostgreSQL.',
    W,
  );

  const node = (id, label, x, y, w, h, fill = '#fafafa', stroke = '#666666') =>
    vertex(
      id,
      label,
      `rounded=0;whiteSpace=wrap;html=1;fillColor=${fill};strokeColor=${stroke};verticalAlign=top;align=left;spacingLeft=10;spacingTop=8;${FONT}fontSize=10;`,
      x,
      y,
      w,
      h,
    );

  cells.push(node('dep-user', '«device»\nКомпьютер / телефон пользователя\n\nБраузер, SPA, MSW, localStorage', 70, 130, 380, 220, '#dae8fc', '#6c8ebf'));
  cells.push(node('dep-pages', '«execution environment»\nGitHub Pages CDN\n\nHTTPS, статические файлы\n/diplomForGpages/', 560, 130, 380, 220, '#d5e8d4', '#82b366'));
  cells.push(node('dep-actions', '«execution environment»\nGitHub Actions\n\nnpm ci → typecheck / lint / tests\n→ build → deploy', 1050, 130, 380, 220, '#fff2cc', '#d6b656'));
  cells.push(node('dep-repo', '«artifact»\nGit-репозиторий\nmain', 1440, 130, 280, 220, '#e1d5e7', '#9673a6'));

  cells.push(node('dep-api', '«execution environment»\nFastAPI + Uvicorn\n\n/api/v1, JWT, RBAC\n(целевой контур)', 560, 520, 380, 220, '#dae8fc', '#6c8ebf'));
  cells.push(node('dep-db', '«database»\nPostgreSQL 16\n\nAlembic, FK, CHECK,\nEXCLUDE для отпусков', 1050, 520, 380, 220, '#d5e8d4', '#82b366'));
  cells.push(node('dep-nginx', '«execution environment»\nNginx / Docker Compose\n\nreverse proxy, TLS', 1440, 520, 280, 220, '#f8cecc', '#b85450'));

  const ar = `edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=block;endFill=1;strokeWidth=1;${FONT}fontSize=9;labelBackgroundColor=#ffffff;`;
  cells.push(edge('dep-a1', 'git push', ar, 'dep-repo', 'dep-actions'));
  cells.push(edge('dep-a2', 'deploy', ar, 'dep-actions', 'dep-pages'));
  cells.push(edge('dep-a3', 'HTTPS', ar, 'dep-pages', 'dep-user'));
  cells.push(edge('dep-a4', 'HTTPS / JSON', ar, 'dep-user', 'dep-api'));
  cells.push(edge('dep-a5', 'SQLAlchemy', ar, 'dep-api', 'dep-db'));
  cells.push(edge('dep-a6', 'proxy', ar.replace('endArrow=block', 'exitX=0.5;exitY=1;entryX=1;entryY=0.5;endArrow=block'), 'dep-nginx', 'dep-api', [[1560, 790], [900, 790], [900, 680]]));

  cells.push(
    vertex(
      'dep-note',
      'Демо: браузер загружает статическую SPA с GitHub Pages; MSW-воркер обслуживает /api/v1, данные лежат в localStorage. Целевой контур: SPA обращается к FastAPI, FastAPI — к PostgreSQL; Nginx и Docker Compose упрощают развёртывание на одном хосте.',
      NOTE,
      70,
      820,
      1650,
      90,
    ),
  );
  footer(cells, W, 'Диаграмма развёртывания · diplomForGpages · 01.12.2026', H - 28);
  return page('6. Развёртывание', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 7. Activity: hiring                                                */
/* ------------------------------------------------------------------ */
function hiringPage() {
  const cells = [];
  const W = 1700;
  const H = 1200;
  heading(
    cells,
    'Деятельность: приём сотрудника',
    'Создание кадровой карточки, учётной записи и первого входа.',
    W,
  );

  lane(cells, 'hire-l1', 'HR / администратор', 40, 100, 480, 980);
  lane(cells, 'hire-l2', 'Система (API + MSW)', 540, 100, 540, 980);
  lane(cells, 'hire-l3', 'Сотрудник', 1100, 100, 520, 980);

  cells.push(vertex('hire-start', '', START, 110, 140, 24, 24));
  cells.push(vertex('hire-a1', 'Открыть «Сотрудники» → «Новый»', ACTION, 70, 200, 300, 60));
  cells.push(vertex('hire-a2', 'Заполнить карточку:\nФИО, подразделение, должность,\nоклад, руководитель', ACTION, 70, 300, 300, 82));
  cells.push(vertex('hire-a3', 'Нужен доступ в систему?', DECISION, 90, 430, 260, 100));
  cells.push(vertex('hire-a4', 'Создать учётную запись\n(роль employee)', ACTION, 70, 590, 300, 62));
  cells.push(vertex('hire-a5', 'Передать логин и\nвременный пароль', ACTION, 70, 700, 300, 62));

  cells.push(vertex('hire-s1', 'Проверить обязательные поля,\nуникальность email,\nсоответствие должности отделу', ACTION_DARK, 610, 260, 380, 82));
  cells.push(vertex('hire-s2', 'Создать Employee + событие «Приём»', ACTION_DARK, 610, 390, 380, 62));
  cells.push(vertex('hire-s3', 'Сгенерировать временный пароль,\nсохранить только хеш,\nmustChangePassword = true', ACTION_DARK, 610, 560, 380, 82));
  cells.push(vertex('hire-s4', 'Проверить текущий пароль,\nдлину нового ≥ 8,\nсменить хеш', ACTION_DARK, 610, 720, 380, 82));
  cells.push(vertex('hire-s5', 'mustChangePassword = false,\nзапись в аудит', ACTION_DARK, 610, 850, 380, 62));
  cells.push(vertex('hire-end', '', END, 780, 1010, 28, 28));

  cells.push(vertex('hire-e1', 'Первый вход\nс временным паролем', ACTION, 1140, 560, 300, 82));
  cells.push(vertex('hire-e2', 'Сменить пароль\nна постоянный', ACTION, 1140, 720, 300, 62));
  cells.push(vertex('hire-e3', 'Работа в системе\n(статус active / probation)', ACTION, 1140, 850, 300, 62));

  const fl = FLOW;
  cells.push(edge('hire-f1', '', fl, 'hire-start', 'hire-a1'));
  cells.push(edge('hire-f2', '', fl, 'hire-a1', 'hire-a2'));
  cells.push(edge('hire-f3', '', fl, 'hire-a2', 'hire-a3'));
  cells.push(edge('hire-f4', 'да', fl, 'hire-a3', 'hire-a4'));
  cells.push(edge('hire-f5', 'нет', fl, 'hire-a3', 'hire-s2', [[470, 480], [470, 421]]));
  cells.push(edge('hire-f6', '', fl, 'hire-a4', 'hire-a5'));
  cells.push(edge('hire-f7', 'данные', fl, 'hire-a2', 'hire-s1'));
  cells.push(edge('hire-f8', '', fl, 'hire-s1', 'hire-s2'));
  cells.push(edge('hire-f9', '', fl, 'hire-a4', 'hire-s3'));
  cells.push(edge('hire-f10', '', fl.replace('endArrow=open', 'exitX=0.5;exitY=1;entryX=0;entryY=0.5;endArrow=open'), 'hire-a5', 'hire-e1', [[240, 800], [1045, 800], [1045, 600]]));
  cells.push(edge('hire-f11', '', fl, 'hire-e1', 'hire-e2'));
  cells.push(edge('hire-f12', '', fl, 'hire-e2', 'hire-s4'));
  cells.push(edge('hire-f13', '', fl, 'hire-s4', 'hire-s5'));
  cells.push(edge('hire-f14', '', fl, 'hire-s5', 'hire-e3'));
  cells.push(edge('hire-f15', '', fl, 'hire-s2', 'hire-end', [[1120, 421], [1120, 1024], [808, 1024]]));
  cells.push(edge('hire-f16', '', fl, 'hire-e3', 'hire-end', [[1460, 881], [1460, 1024], [808, 1024]]));

  cells.push(
    vertex(
      'hire-note',
      'При приёме без доступа создаётся только кадровая карточка. Испытательный срок — 3 месяца: статус probation автоматически становится active после этой даты. Временный пароль показывается один раз и не хранится в открытом виде.',
      NOTE,
      40,
      1100,
      1580,
      70,
    ),
  );
  footer(cells, W, 'Activity-диаграмма · приём сотрудника · diplomForGpages · 01.12.2026', H - 28);
  return page('7. Деятельность: приём сотрудника', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 8. Activity: absence approval                                      */
/* ------------------------------------------------------------------ */
function absenceActivityPage() {
  const cells = [];
  const W = 1500;
  const H = 1500;
  heading(
    cells,
    'Деятельность: согласование отсутствия',
    'Заявка, проверки, решение по задачам, обновление статуса, табеля и ленты событий.',
    W,
  );

  cells.push(vertex('abs-start', '', START, 480, 110, 24, 24));
  cells.push(vertex('abs-a1', 'Сотрудник: открыть «Отсутствия» → «Новая заявка»', ACTION, 260, 170, 440, 60));
  cells.push(vertex('abs-a2', 'Сотрудник: выбрать тип и период, указать причину', ACTION, 260, 260, 440, 60));
  cells.push(vertex('abs-a3', 'Сотрудник: отправить заявку', ACTION, 260, 350, 440, 50));
  cells.push(vertex('abs-s1', 'Система: проверить даты, пересечения, остаток отпуска', ACTION_DARK, 260, 440, 440, 70));
  cells.push(vertex('abs-d1', 'Данные корректны?', DECISION, 330, 550, 300, 100));
  cells.push(vertex('abs-s2', 'Система: создать pending, уведомить HR и руководителя, записать аудит', ACTION_DARK, 260, 690, 440, 70));
  cells.push(vertex('abs-h1', 'HR / руководитель: открыть заявку из уведомления', ACTION, 260, 800, 440, 60));
  cells.push(vertex('abs-d2', 'Больничный?', DECISION, 330, 900, 300, 100));
  cells.push(vertex('abs-d3', 'Согласовать?', DECISION, 330, 1040, 300, 100));
  cells.push(vertex('abs-d4', 'Есть активные задачи?', DECISION, 330, 1180, 300, 100));
  cells.push(vertex('abs-s3', 'Система: обновить заявку, статус сотрудника, табель, событие, уведомление, аудит', ACTION_DARK, 260, 1320, 440, 80));
  cells.push(vertex('abs-end', '', END, 480, 1430, 24, 24));

  cells.push(vertex('abs-error', 'Вернуть 400 / 403\nи сообщение об ошибке', ACTION, 880, 550, 400, 60, '#f8cecc', '#b85450'));
  cells.push(vertex('abs-h2', 'Подтвердить факт\n(HR / администратор)', ACTION, 880, 900, 400, 60));
  cells.push(vertex('abs-h3', 'Отклонить заявку\nstatus = rejected', ACTION, 880, 1040, 400, 60, '#f8cecc', '#b85450'));
  cells.push(vertex('abs-h4', 'По задачам: оставить / передать.<br>Кандидат — участник проекта<br>без отсутствия, загрузка менее 100%', ACTION, 880, 1180, 400, 80, '#f8cecc', '#b85450'));

  const fl = FLOW;
  cells.push(edge('abs-f1', '', fl, 'abs-start', 'abs-a1'));
  cells.push(edge('abs-f2', '', fl, 'abs-a1', 'abs-a2'));
  cells.push(edge('abs-f3', '', fl, 'abs-a2', 'abs-a3'));
  cells.push(edge('abs-f4', 'POST /absences', fl, 'abs-a3', 'abs-s1'));
  cells.push(edge('abs-f5', '', fl, 'abs-s1', 'abs-d1'));
  cells.push(edge('abs-f6', 'нет', fl, 'abs-d1', 'abs-error'));
  cells.push(edge('abs-f7', 'да', fl, 'abs-d1', 'abs-s2'));
  cells.push(edge('abs-f8', '', fl, 'abs-s2', 'abs-h1'));
  cells.push(edge('abs-f9', 'исправить и повторить', fl.replace('endArrow=open', 'exitX=1;exitY=0.5;entryX=1;entryY=0.5;endArrow=open'), 'abs-error', 'abs-a2', [[1340, 580], [1340, 290]]));
  cells.push(edge('abs-f10', '', fl, 'abs-h1', 'abs-d2'));
  cells.push(edge('abs-f11', 'да', fl, 'abs-d2', 'abs-h2'));
  cells.push(edge('abs-f12', 'нет', fl, 'abs-d2', 'abs-d3'));
  cells.push(edge('abs-f13', '', fl, 'abs-d3', 'abs-d4', [[480, 1090], [480, 1180]]));
  cells.push(edge('abs-f14', 'нет', fl, 'abs-d3', 'abs-h3'));
  cells.push(edge('abs-f15', 'да', fl, 'abs-d4', 'abs-h4'));
  cells.push(edge('abs-f16', 'нет', fl, 'abs-d4', 'abs-s3'));
  cells.push(edge('abs-f17', '', fl, 'abs-s3', 'abs-end'));

  const merge = (id, source, y, x) =>
    edge(id, '', fl.replace('endArrow=open', 'exitX=1;exitY=0.5;entryX=1;entryY=0.5;endArrow=open'), source, 'abs-s3', [[x, y], [x, 1360], [700, 1360]]);
  cells.push(merge('abs-m1', 'abs-h2', 930, 1320));
  cells.push(merge('abs-m2', 'abs-h3', 1070, 1340));
  cells.push(merge('abs-m3', 'abs-h4', 1220, 1360));

  cells.push(
    vertex(
      'abs-note',
      'Больничный не согласуется и не отклоняется: HR или администратор только подтверждает факт. Согласованная заявка вытесняет ручные правки табеля за эти дни и создаёт событие в кадровой ленте. Отклонённая заявка событие не создаёт.',
      NOTE,
      900,
      140,
      500,
      120,
    ),
  );
  footer(cells, W, 'Activity-диаграмма · согласование отсутствия · diplomForGpages · 01.12.2026', H - 28);
  return page('8. Деятельность: согласование отсутствия', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 9. Activity: dismissal                                             */
/* ------------------------------------------------------------------ */
function dismissalPage() {
  const cells = [];
  const W = 1500;
  const H = 1550;
  heading(
    cells,
    'Деятельность: увольнение',
    'Мягкий архив: проверка блокеров, переназначение задач и проектов, деактивация доступа.',
    W,
  );

  cells.push(vertex('dis-start', '', START, 480, 110, 24, 24));
  cells.push(vertex('dis-a1', 'Администратор: открыть карточку сотрудника → «Событие» → «Увольнение»', ACTION, 260, 170, 440, 60));
  cells.push(vertex('dis-a2', 'Администратор: указать дату и причину', ACTION, 260, 260, 440, 50));
  cells.push(vertex('dis-s1', 'Система: проверить активные задачи (status = todo)', ACTION_DARK, 260, 350, 440, 60));
  cells.push(vertex('dis-d1', 'Есть активные задачи?', DECISION, 330, 450, 300, 100));
  cells.push(vertex('dis-m1', 'Руководитель проекта:\nпереназначить активные задачи', ACTION, 880, 450, 400, 60));
  cells.push(vertex('dis-s2', 'Система: проверить проекты с managerId = сотрудник', ACTION_DARK, 260, 600, 440, 60));
  cells.push(vertex('dis-d2', 'Есть проекты,\nгде он руководитель?', DECISION, 330, 700, 300, 110));
  cells.push(vertex('dis-m2', 'Выбрать нового руководителя\nдля каждого проекта', ACTION, 880, 700, 400, 60));
  cells.push(vertex('dis-a3', 'Администратор: подтвердить увольнение', ACTION, 260, 850, 440, 50));
  cells.push(vertex('dis-d3', 'Блокеры устранены?', DECISION, 330, 940, 300, 100));
  cells.push(vertex('dis-s3', 'Система: создать событие «Увольнение»', ACTION_DARK, 260, 1080, 440, 60));
  cells.push(vertex('dis-s4', 'Система: status = dismissed, указать dismissalDate', ACTION_DARK, 260, 1170, 440, 60));
  cells.push(vertex('dis-s5', 'Система: деактивировать учётную запись (isActive = false)', ACTION_DARK, 260, 1260, 440, 60));
  cells.push(vertex('dis-s6', 'Система: закрыть будущие назначения, отклонить pending-заявки, передать подчинённых и headId', ACTION_DARK, 260, 1350, 440, 80));
  cells.push(vertex('dis-end', '', END, 480, 1460, 24, 24));

  const fl = FLOW;
  cells.push(edge('dis-f1', '', fl, 'dis-start', 'dis-a1'));
  cells.push(edge('dis-f2', '', fl, 'dis-a1', 'dis-a2'));
  cells.push(edge('dis-f3', '', fl, 'dis-a2', 'dis-s1'));
  cells.push(edge('dis-f4', '', fl, 'dis-s1', 'dis-d1'));
  cells.push(edge('dis-f5', 'да', fl, 'dis-d1', 'dis-m1'));
  cells.push(edge('dis-f6', 'нет', fl, 'dis-d1', 'dis-s2'));
  cells.push(edge('dis-f7', '', fl.replace('endArrow=open', 'exitX=0;exitY=0.5;entryX=1;entryY=0.5;endArrow=open'), 'dis-m1', 'dis-s2', [[760, 480], [760, 630]]));
  cells.push(edge('dis-f8', '', fl, 'dis-s2', 'dis-d2'));
  cells.push(edge('dis-f9', 'да', fl, 'dis-d2', 'dis-m2'));
  cells.push(edge('dis-f10', 'нет', fl, 'dis-d2', 'dis-a3'));
  cells.push(edge('dis-f11', '', fl.replace('endArrow=open', 'exitX=0;exitY=0.5;entryX=1;entryY=0.5;endArrow=open'), 'dis-m2', 'dis-d3', [[760, 730], [760, 990]]));
  cells.push(edge('dis-f12', '', fl, 'dis-a3', 'dis-d3'));
  cells.push(edge('dis-f13', 'да', fl, 'dis-d3', 'dis-s3'));
  cells.push(edge('dis-f14', 'нет', fl.replace('endArrow=open', 'exitX=1;exitY=0.5;entryX=1;entryY=0.5;endArrow=open'), 'dis-d3', 'dis-a1', [[1420, 990], [1420, 150], [700, 150]]));
  cells.push(edge('dis-f15', '', fl, 'dis-s3', 'dis-s4'));
  cells.push(edge('dis-f16', '', fl, 'dis-s4', 'dis-s5'));
  cells.push(edge('dis-f17', '', fl, 'dis-s5', 'dis-s6'));
  cells.push(edge('dis-f18', '', fl, 'dis-s6', 'dis-end'));

  cells.push(
    vertex(
      'dis-note',
      'Увольнение блокируется, пока есть активные задачи или проекты без нового руководителя. После сохранения карточка остаётся в истории и отчётах, но исчезает из активных списков. Физическое удаление (DELETE /employees/:id) — отдельная аварийная операция только для администратора.',
      NOTE,
      880,
      170,
      500,
      140,
    ),
  );
  footer(cells, W, 'Activity-диаграмма · увольнение · diplomForGpages · 01.12.2026', H - 28);
  return page('9. Деятельность: увольнение', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 10. Sequence: absence approval                                     */
/* ------------------------------------------------------------------ */
function absenceSequencePage() {
  const cells = [];
  const W = 1800;
  const H = 1360;
  heading(
    cells,
    'Последовательность: согласование отсутствия',
    'Заявка сотрудника → проверка API → решение согласующего → задачи, табель, событие и уведомления.',
    W,
  );

  const xs = [200, 520, 840, 1160, 1480];
  const names = ['Сотрудник', 'SPA (React)', 'API (MSW / FastAPI)', 'База данных', 'HR / руководитель'];
  const ids = ['seq-emp', 'seq-spa', 'seq-api', 'seq-db', 'seq-hr'];
  names.forEach((name, index) => {
    cells.push(vertex(ids[index], name, LIFELINE, xs[index] - 80, 120, 160, 1050));
  });

  const msg = (id, label, from, to, y, dashed = false) => {
    cells.push(
      lineEdge(
        id,
        label,
        dashed ? RET : MSG,
        [from, y],
        [to, y],
      ),
    );
  };

  msg('sq-m1', '1. Заполнить и отправить заявку', 200, 520, 230);
  msg('sq-m2', '2. POST /absences', 520, 840, 280);
  msg('sq-m3', '3. Проверить даты, пересечения, остаток', 840, 1160, 330);
  msg('sq-m4', '4. Сохранить pending + уведомления', 840, 1160, 380);
  msg('sq-m5', '5. 201 · заявка создана', 840, 520, 430, true);
  msg('sq-m6', '6. Показать «На согласовании»', 520, 200, 480, true);
  msg('sq-m7', '7. Открыть заявку', 1480, 840, 540);
  msg('sq-m8', '8. GET /absences/:id/task-handover', 840, 1160, 590);
  msg('sq-m9', '9. Задачи + кандидаты', 1160, 840, 640, true);
  msg('sq-m10', '10. Решения keep / reassign', 1480, 840, 700);
  msg('sq-m11', '11. PATCH /absences/:id/status', 840, 1160, 760);
  msg('sq-m12', '12. Обновить заявку, задачи, табель,\nсобытие, аудит', 840, 1160, 820);
  msg('sq-m13', '13. Уведомление сотруднику', 840, 520, 880, true);
  msg('sq-m14', '14. 200 · согласовано', 840, 1480, 940, true);
  msg('sq-m15', '15. Показать результат', 520, 200, 1000, true);

  cells.push(
    vertex(
      'sq-note',
      'Больничный не проходит ветку approve/reject: HR или администратор только подтверждает факт. Для отпуска, командировки и учёбы при наличии активных задач сначала принимается решение по каждой задаче.',
      NOTE,
      80,
      1190,
      1640,
      70,
    ),
  );
  footer(cells, W, 'Sequence-диаграмма · согласование отсутствия · diplomForGpages · 01.12.2026', H - 28);
  return page('10. Последовательность: согласование отсутствия', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 11. Sequence: timesheet approval                                   */
/* ------------------------------------------------------------------ */
function timesheetSequencePage() {
  const cells = [];
  const W = 1800;
  const H = 1360;
  heading(
    cells,
    'Последовательность: заполнение и утверждение табеля',
    'Правка ячеек, проверка рабочего дня, утверждение и аварийная правка администратора.',
    W,
  );

  const xs = [200, 520, 840, 1160, 1480];
  const names = ['HR / руководитель', 'SPA (React)', 'API (MSW / FastAPI)', 'База данных', 'Сотрудник / admin'];
  const ids = ['ts-hr', 'ts-spa', 'ts-api', 'ts-db', 'ts-emp'];
  names.forEach((name, index) => {
    cells.push(vertex(ids[index], name, LIFELINE, xs[index] - 80, 120, 160, 1050));
  });

  const msg = (id, label, from, to, y, dashed = false) => {
    cells.push(lineEdge(id, label, dashed ? RET : MSG, [from, y], [to, y]));
  };

  msg('ts-m1', '1. Открыть табель за месяц', 200, 520, 230);
  msg('ts-m2', '2. GET /timesheet?month=YYYY-MM', 520, 840, 280);
  msg('ts-m3', '3. Собрать строки, нормы, отсутствия', 840, 1160, 330);
  msg('ts-m4', '4. 200 · строки и статусы', 840, 520, 380, true);
  msg('ts-m5', '5. Изменить ячейку', 520, 200, 430, true);
  msg('ts-m6', '6. PATCH /timesheet/:employeeId/:date', 200, 840, 480);
  msg('ts-m7', '7. Проверить дату, hireDate,\nрабочий день, статус табеля', 840, 1160, 540);
  msg('ts-m8', '8. Сохранить override + аудит', 840, 1160, 600);
  msg('ts-m9', '9. 200 · ok', 840, 200, 650, true);
  msg('ts-m10', '10. Утвердить табель', 200, 840, 710);
  msg('ts-m11', '11. PATCH /timesheet/:employeeId/status', 840, 1160, 760);
  msg('ts-m12', '12. Проверить роль, зону, «не свой»', 840, 1160, 810);
  msg('ts-m13', '13. status = approved + аудит', 840, 1160, 860);
  msg('ts-m14', '14. 200 · утверждено', 840, 200, 910, true);
  msg('ts-m15', '15. Сотрудник видит статус', 1160, 1480, 960, true);
  msg('ts-m16', '16. admin: аварийная правка после утверждения', 1480, 840, 1010);

  cells.push(
    vertex(
      'ts-note',
      'HR не правит собственный табель; руководитель не правит отметки, но утверждает табели своей зоны. После approved правки запрещены всем, кроме admin; каждая правка и утверждение пишутся в аудит.',
      NOTE,
      80,
      1190,
      1640,
      70,
    ),
  );
  footer(cells, W, 'Sequence-диаграмма · табель · diplomForGpages · 01.12.2026', H - 28);
  return page('11. Последовательность: утверждение табеля', W, H, cells);
}

/* ------------------------------------------------------------------ */
/* 12. State: employee                                                */
/* ------------------------------------------------------------------ */
function statePage() {
  const cells = [];
  const W = 1700;
  const H = 1100;
  heading(
    cells,
    'Состояния: жизненный цикл сотрудника',
    'Статус — производная от кадровых событий и подтверждённых отсутствий.',
    W,
  );

  cells.push(vertex('st-start', '', START, 120, 210, 26, 26));
  cells.push(vertex('st-hire', 'Приём\n(hire)', STATE_WARN, 210, 170, 180, 80));
  cells.push(vertex('st-prob', 'Испытательный срок\n(probation)', STATE_WARN, 500, 150, 230, 90));
  cells.push(vertex('st-active', 'Активный\n(active)', STATE, 500, 360, 230, 90));
  cells.push(vertex('st-vac', 'Отпуск\n(vacation)', STATE, 850, 250, 210, 80));
  cells.push(vertex('st-sick', 'Больничный\n(sick_leave)', STATE_END, 850, 450, 210, 80));
  cells.push(vertex('st-dismissed', 'Уволен\n(dismissed)', STATE_END, 1250, 360, 210, 80));
  cells.push(vertex('st-restored', 'Восстановлен\n(active / probation)', STATE, 1250, 600, 230, 90));
  cells.push(vertex('st-end', '', END, 1450, 900, 28, 28));

  const fl = FLOW;
  cells.push(edge('st-f1', '', fl, 'st-start', 'st-hire'));
  cells.push(edge('st-f2', '3 месяца', fl, 'st-prob', 'st-active'));
  cells.push(edge('st-f3', 'испытательный срок', fl, 'st-hire', 'st-prob'));
  cells.push(edge('st-f4', 'нет испытания', fl, 'st-hire', 'st-active', [[380, 210], [380, 405], [500, 405]]));
  cells.push(edge('st-f5', 'отпуск согласован', fl, 'st-active', 'st-vac'));
  cells.push(edge('st-f6', 'отпуск закончился', fl.replace('endArrow=open', 'exitX=0;exitY=0.5;entryX=0.5;entryY=0;endArrow=open'), 'st-vac', 'st-active', [[790, 290], [790, 350], [615, 350]]));
  cells.push(edge('st-f7', 'больничный подтверждён', fl, 'st-active', 'st-sick'));
  cells.push(edge('st-f8', 'больничный закрыт', fl.replace('endArrow=open', 'exitX=0;exitY=0.5;entryX=0.5;entryY=1;endArrow=open'), 'st-sick', 'st-active', [[790, 523], [790, 550], [615, 550]]));
  cells.push(edge('st-f9', 'увольнение', fl, 'st-active', 'st-dismissed'));
  cells.push(edge('st-f10', 'восстановление', fl, 'st-dismissed', 'st-restored'));
  cells.push(edge('st-f11', 'повторное увольнение', fl, 'st-restored', 'st-end'));

  cells.push(
    vertex(
      'st-note',
      'При загрузке БД статус пересчитывается: если сегодня нет подтверждённого отсутствия, vacation/sick_leave заменяется на active или probation. Поэтому статус не «залипает» после окончания отпуска. Уволенный сотрудник остаётся в истории и отчётах, но не в активных списках.',
      NOTE,
      80,
      700,
      1080,
      60,
    ),
  );
  cells.push(
    vertex(
      'st-note-2',
      'Переходы vacation/sick_leave выполняются только для approved-заявок. Pending-заявка статус не меняет; rejected — тоже. Больничный требует подтверждения HR/администратора.',
      NOTE,
      80,
      790,
      1080,
      60,
    ),
  );
  footer(cells, W, 'State-диаграмма · сотрудник · diplomForGpages · 01.12.2026', H - 28);
  return page('12. Состояния: сотрудник', W, H, cells);
}

const pages = [
  useCasePage(),
  classStaffPage(),
  classProjectPage(),
  erStaffPage(),
  erProjectPage(),
  componentPage(),
  deploymentPage(),
  hiringPage(),
  absenceActivityPage(),
  dismissalPage(),
  absenceSequencePage(),
  timesheetSequencePage(),
  statePage(),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net" agent="diplomForGpages UML generator" version="24.7.7" pages="${pages.length}">
${pages.join('\n')}
</mxfile>
`;

fs.writeFileSync(OUT, xml, 'utf8');
console.log(`Written ${OUT}`);
console.log(`Pages: ${pages.length}`);
console.log(`Size: ${(xml.length / 1024).toFixed(1)} KiB`);
