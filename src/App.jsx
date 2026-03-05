import React, { useState } from 'react';
import { 
  LayoutDashboard, CheckSquare, FileUp, Users, 
  Bell, LogOut, Clock, Lock, User 
} from 'lucide-react';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // 'student' o 'tutor'
  const [currentView, setCurrentView] = useState('dashboard');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Diseño de Wireframes', completed: true, priority: 'Alta' },
    { id: 2, text: 'Definición de Arquitectura', completed: false, priority: 'Media' },
    { id: 3, text: 'Prototipo en React', completed: false, priority: 'Alta' },
  ]);

  // Manejo de Login
  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole(null);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // --- VISTA DE LOGIN ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-blue-600 p-8 text-white text-center">
            <h2 className="text-3xl font-bold">SSPE</h2>
            <p className="text-blue-100 mt-2">Seguimiento de Proyectos Estudiantiles</p>
          </div>
          <div className="p-8 space-y-6">
            <div className="space-y-4">
              <button 
                onClick={() => handleLogin('student')}
                className="w-full flex items-center justify-between p-4 border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-blue-100 transition">
                    <User className="text-slate-600 group-hover:text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Acceso Estudiante</p>
                    <p className="text-xs text-slate-500">Gestionar mis entregas</p>
                  </div>
                </div>
              </button>

              <button 
                onClick={() => handleLogin('tutor')}
                className="w-full flex items-center justify-between p-4 border-2 border-slate-100 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-indigo-100 transition">
                    <Users className="text-slate-600 group-hover:text-indigo-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Acceso Tutor</p>
                    <p className="text-xs text-slate-500">Supervisar equipos</p>
                  </div>
                </div>
              </button>
            </div>
            <p className="text-center text-xs text-slate-400">Prototipo funcional para evaluación académica</p>
          </div>
        </div>
      </div>
    );
  }

  // --- COMPONENTES DE VISTA PRINCIPAL ---
  const Dashboard = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
        Bienvenido, {role === 'student' ? 'Carlos (Estudiante)' : 'Dr. Martínez (Tutor)'}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Proyecto Activo</h3>
          <p className="text-lg font-bold text-slate-800 mb-2">Diseño de Interfaces Web</p>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <span className="text-xs font-semibold text-blue-600">65% de progreso</span>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Próximo Hito</h3>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><Clock size={20}/></div>
            <div>
              <p className="font-bold text-slate-800 italic">12 de Marzo</p>
              <p className="text-xs text-slate-500">Entrega de Prototipo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar Dinámico */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold shadow-lg shadow-blue-900/20">
              SS
            </div>
            <span className="font-bold text-lg tracking-tight">SSPE System</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${currentView === 'dashboard' ? 'bg-blue-600 shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </button>
          
          {role === 'student' ? (
            <>
              <button 
                onClick={() => setCurrentView('tasks')}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${currentView === 'tasks' ? 'bg-blue-600 shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
              >
                <CheckSquare size={20} /> Mis Tareas
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all">
                <FileUp size={20} /> Entregas
              </button>
            </>
          ) : (
            <button 
              onClick={() => setCurrentView('tutor')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${currentView === 'tutor' ? 'bg-blue-600 shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
            >
              <Users size={20} /> Supervisión
            </button>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 p-3 rounded-xl mb-4">
            <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Sesión activa</p>
            <p className="text-sm font-medium">{role === 'student' ? 'Estudiante' : 'Tutor'}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <LogOut size={20} /> Salir
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {currentView === 'dashboard' && <Dashboard />}
          
          {currentView === 'tasks' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">Tareas del Equipo</h1>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y">
                {tasks.map(task => (
                  <div key={task.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                    <div className="flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        checked={task.completed} 
                        onChange={() => toggleTask(task.id)}
                        className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className={`font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                        {task.text}
                      </span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${task.priority === 'Alta' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === 'tutor' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">Estado de los Grupos</h1>
              <div className="grid gap-4">
                <div className="bg-white p-5 rounded-2xl border-l-4 border-red-500 shadow-sm flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">Equipo 4 - Reconstrucción Web</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                      <Clock size={14}/> Crítico: Inactivo hace 3 días
                    </p>
                  </div>
                  <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-bold transition-shadow shadow-lg shadow-red-200">
                    Enviar Alerta
                  </button>
                </div>
                <div className="bg-white p-5 rounded-2xl border-l-4 border-green-500 shadow-sm flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">Equipo 1 - UX Research</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                      <CheckSquare size={14}/> Hito 2 pendiente de calificación
                    </p>
                  </div>
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all">
                    Revisar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;