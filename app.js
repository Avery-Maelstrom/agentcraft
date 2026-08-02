// ===== 状态管理 =====
let state = {
  currentLessonId: 'ch1-1',
  completedLessons: new Set(),
  notes: {},
  activeTab: 'exercise',
  sidebarOpen: true,
  editorOpen: true
};

function loadState() {
  try {
    const s = localStorage.getItem('agentcraft_state');
    if (s) {
      const p = JSON.parse(s);
      state.completedLessons = new Set(p.completedLessons || []);
      state.notes = p.notes || {};
    }
  } catch(e) {}
}

function saveState() {
  localStorage.setItem('agentcraft_state', JSON.stringify({
    completedLessons: [...state.completedLessons],
    notes: state.notes
  }));
}

// ===== 初始化 =====
loadState();
renderSidebar();
loadLesson(state.currentLessonId);

// ===== 侧边栏 =====
function renderSidebar() {
  const list = document.getElementById('chapterList');
  list.innerHTML = '';
  TUTORIAL_DATA.parts.forEach(function(part) {
    part.chapters.forEach(function(chapter) {
      const group = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'chapter-title';
      title.innerHTML = '<span class="arrow open">▶</span> ' + chapter.title;
      title.onclick = function() {
        var ll = title.nextElementSibling;
        if (ll) ll.classList.toggle('collapsed');
        var arrow = title.querySelector('.arrow');
        if (arrow) arrow.classList.toggle('open');
      };
      group.appendChild(title);
      const lessonList = document.createElement('div');
      lessonList.className = 'lesson-list';
      chapter.lessons.forEach(function(lesson) {
        const item = document.createElement('div');
        item.className = 'lesson-item';
        if (state.currentLessonId === lesson.id) item.className += ' active';
        if (state.completedLessons.has(lesson.id)) item.className += ' completed';
        const check = document.createElement('span');
        check.className = 'lesson-check';
        check.textContent = state.completedLessons.has(lesson.id) ? '✓' : '';
        item.appendChild(check);
        item.appendChild(document.createTextNode(' ' + lesson.title));
        item.onclick = function() { loadLesson(lesson.id); };
        lessonList.appendChild(item);
      });
      group.appendChild(lessonList);
      list.appendChild(group);
    });
  });
  updateProgress();
}

// ===== 加载课程 =====
function loadLesson(lessonId) {
  state.currentLessonId = lessonId;
  var lesson = null;
  TUTORIAL_DATA.parts.forEach(function(p) {
    p.chapters.forEach(function(c) {
      c.lessons.forEach(function(l) {
        if (l.id === lessonId) lesson = l;
      });
    });
  });
  if (!lesson) return;
  document.getElementById('lessonTitle').textContent = lesson.title;
  const body = document.getElementById('contentBody');
  let html = renderMarkdown(lesson.content);
  if (lesson.keyPoints && lesson.keyPoints.length) {
    html += '<div class="key-points"><h4> 核心要点</h4><ul>';
    lesson.keyPoints.forEach(function(k) {
      html += '<li>' + k + '</li>';
    });
    html += '</ul></div>';
  }
  body.innerHTML = html;
  body.className = 'content-body fade-in';
  if (lesson.exercise) {
    document.getElementById('exerciseTitle').textContent = lesson.exercise.title;
    document.getElementById('exerciseDesc').textContent = lesson.exercise.desc;
    document.getElementById('hintBox').textContent = lesson.exercise.hint || '';
    document.getElementById('solutionCode').textContent = lesson.exercise.solution || '';
    document.getElementById('codeEditor').value = lesson.exercise.starterCode || '';
    document.getElementById('terminalOutput').innerHTML = '$ 点击"运行"执行代码...';
    document.getElementById('hintBox').classList.remove('show');
    document.getElementById('solutionBox').classList.remove('show');
  }
  const btn = document.getElementById('completeBtn');
  if (state.completedLessons.has(lessonId)) {
    btn.textContent = '✓ 已完成';
    btn.classList.add('btn-success');
  } else {
    btn.textContent = '○ 标记完成';
    btn.classList.remove('btn-success');
  }
  renderNotes();
  renderSidebar();
}

// ===== Markdown 渲染 =====
function renderMarkdown(text) {
  return text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
}

// ===== 导航 =====
function navigateLesson(dir) {
  const allLessons = [];
  TUTORIAL_DATA.parts.forEach(function(p) {
    p.chapters.forEach(function(c) {
      c.lessons.forEach(function(l) { allLessons.push(l.id); });
    });
  });
  const idx = allLessons.indexOf(state.currentLessonId);
  const newIdx = idx + dir;
  if (newIdx >= 0 && newIdx < allLessons.length) loadLesson(allLessons[newIdx]);
}

function toggleComplete() {
  if (state.completedLessons.has(state.currentLessonId)) {
    state.completedLessons.delete(state.currentLessonId);
  } else {
    state.completedLessons.add(state.currentLessonId);
  }
  saveState();
  loadLesson(state.currentLessonId);
}

function updateProgress() {
  const total = TUTORIAL_DATA.totalLessons;
  const completed = state.completedLessons.size;
  const pct = Math.round((completed / total) * 100);
  document.getElementById('progressText').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
}

// ===== 编辑器 Tab =====
function switchTab(tab) {
  state.activeTab = tab;
  const tabs = document.querySelectorAll('.editor-tab');
  tabs[0].classList.toggle('active', tab === 'exercise');
  tabs[1].classList.toggle('active', tab === 'notes');
  document.getElementById('exerciseTab').style.display = tab === 'exercise' ? 'flex' : 'none';
  document.getElementById('notesTab').style.display = tab === 'notes' ? 'flex' : 'none';
}

function toggleHint() { document.getElementById('hintBox').classList.toggle('show'); }
function toggleSolution() { document.getElementById('solutionBox').classList.toggle('show'); }

// ===== 代码运行 =====
function runCode() {
  const code = document.getElementById('codeEditor').value;
  const output = document.getElementById('terminalOutput');
  output.innerHTML = '<span class="info">正在执行...</span>';
  setTimeout(function() {
    try {
      const result = simulatePython(code);
      output.innerHTML = '<span class="success">' + escapeHtml(result) + '</span>';
    } catch(e) {
      output.innerHTML = '<span class="error">错误: ' + escapeHtml(e.message) + '</span>';
    }
  }, 400);
}

function simulatePython(code) {
  let output = [];
  const lines = code.split('\n');
  let vars = {};
  for (const line of lines) {
    const trimmed = line.trim();
    const printMatch = trimmed.match(/print\s*\(\s*(?:f?['"](.+?)['"]|(.+?))\s*\)/);
    if (printMatch) {
      let content = printMatch[1] || printMatch[2] || '';
      if (content.startsWith("f'") || content.startsWith('f"')) {
        const str = content.slice(2, -1);
        content = str.replace(/\{([^}]+)\}/g, function(m, expr) {
          if (vars[expr] !== undefined) return vars[expr];
          const selfMatch = expr.match(/self\.(\w+)/);
          if (selfMatch && vars[selfMatch[1]] !== undefined) return vars[selfMatch[1]];
          return m;
        });
      } else if ((content.startsWith("'") && content.endsWith("'")) || (content.startsWith('"') && content.endsWith('"'))) {
        content = content.slice(1, -1);
      }
      output.push(content);
    }
    const assignMatch = trimmed.match(/^(\w+)\s*=\s*(.+)/);
    if (assignMatch && !trimmed.startsWith('def') && !trimmed.startsWith('class') && !trimmed.startsWith('#')) {
      vars[assignMatch[1]] = assignMatch[2].replace(/['"]/g, '');
    }
    const selfAssign = trimmed.match(/self\.(\w+)\s*=\s*(\w+)/);
    if (selfAssign) { vars[selfAssign[1]] = selfAssign[2]; }
  }
  if (output.length === 0) {
    const classMatch = code.match(/class\s+(\w+)/);
    const callMatch = code.match(/(\w+)\.(\w+)\(\)/);
    if (classMatch && callMatch) {
      output.push('[模拟运行] ' + callMatch[1] + '.' + callMatch[2] + '() 执行成功');
    }
  }
  if (output.length === 0) output.push('[程序运行完成，无输出]');
  return output.join('\n');
}

function escapeHtml(text) {
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function resetCode() {
  let lesson = null;
  TUTORIAL_DATA.parts.forEach(function(p) {
    p.chapters.forEach(function(c) {
      c.lessons.forEach(function(l) {
        if (l.id === state.currentLessonId) lesson = l;
      });
    });
  });
  if (lesson && lesson.exercise) {
    document.getElementById('codeEditor').value = lesson.exercise.starterCode || '';
  }
  document.getElementById('terminalOutput').innerHTML = '$ 代码已重置';
}

function copyCode() {
  const code = document.getElementById('codeEditor').value;
  navigator.clipboard.writeText(code).then(function() { alert('代码已复制'); });
}

// ===== 笔记 =====
function renderNotes() {
  const list = document.getElementById('notesList');
  const lessonNotes = Object.values(state.notes).filter(function(n) { return n.lessonId === state.currentLessonId; });
  if (lessonNotes.length === 0) {
    list.innerHTML = '<p style="color:var(--text-light);font-size:13px;text-align:center;padding:20px">暂无笔记</p>';
    return;
  }
  list.innerHTML = lessonNotes.map(function(n) {
    return '<div class="note-card"><textarea onchange="updateNote(\'' + n.id + '\',this.value)">' + escapeHtml(n.content) + '</textarea><div class="note-card-actions"><button onclick="downloadSingleNote(\'' + n.id + '\')">下载</button><button class="delete-btn" onclick="deleteNote(\'' + n.id + '\')">删除</button></div></div>';
  }).join('');
}

function addNote() {
  const content = document.getElementById('newNoteContent').value.trim();
  if (!content) return;
  const id = 'note-' + Date.now();
  state.notes[id] = { id: id, lessonId: state.currentLessonId, content: content, createdAt: Date.now() };
  saveState();
  document.getElementById('newNoteContent').value = '';
  renderNotes();
}

function updateNote(id, content) {
  if (state.notes[id]) { state.notes[id].content = content; saveState(); }
}

function deleteNote(id) {
  delete state.notes[id];
  saveState();
  renderNotes();
}

function downloadSingleNote(id) {
  const note = state.notes[id];
  if (!note) return;
  const blob = new Blob([note.content], { type: 'text/markdown' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '笔记-' + note.lessonId + '.md';
  a.click();
}

function downloadNotes() {
  const lessonNotes = Object.values(state.notes).filter(function(n) { return n.lessonId === state.currentLessonId; });
  if (lessonNotes.length === 0) { alert('暂无笔记'); return; }
  const content = lessonNotes.map(function(n) { return '# 笔记\n\n' + n.content + '\n\n---\n'; }).join('\n');
  const blob = new Blob([content], { type: 'text/markdown' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '笔记-' + state.currentLessonId + '.md';
  a.click();
}

// ===== UI =====
function toggleSidebar() {
  state.sidebarOpen = !state.sidebarOpen;
  document.getElementById('sidebar').classList.toggle('collapsed', !state.sidebarOpen);
}

function toggleEditor() {
  state.editorOpen = !state.editorOpen;
  document.getElementById('editorPanel').classList.toggle('collapsed', !state.editorOpen);
}

document.getElementById('codeEditor').addEventListener('keydown', function(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = this.selectionStart, en = this.selectionEnd;
    this.value = this.value.substring(0, s) + '    ' + this.value.substring(en);
    this.selectionStart = this.selectionEnd = s + 4;
  }
});
