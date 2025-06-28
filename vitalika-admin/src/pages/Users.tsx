import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronDown, MoreHorizontal, Eye, UserX, UserCog, UserCheck } from 'lucide-react';
import { userService, type User } from '../services/users';
import { toast } from 'react-hot-toast';

const USERS_PER_PAGE = 15;

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [userTypeFilter, setUserTypeFilter] = useState<'all' | 'admin' | 'common'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [showMakeAdminModal, setShowMakeAdminModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [showActivateModal, setShowActivateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    // Reset to first page when filter or search changes
    setCurrentPage(1);
  }, [searchTerm, userTypeFilter, statusFilter]);

  const fetchUsers = async () => {
    try {
      const response = await userService.getUsers();
      setUsers(response.data);
      setTotalCount(response.count);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Error al cargar los usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivateUser = async () => {
    if (!selectedUser) return;

    try {
      await userService.banUser(selectedUser.id);
      toast.success(`${selectedUser.name} ha sido desactivado exitosamente`);
      setShowDeactivateModal(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error deactivating user:', error);
      toast.error('Error al desactivar el usuario');
    }
  };

  const handleActivateUser = async () => {
    if (!selectedUser) return;

    try {
      await userService.activateUser(selectedUser.id);
      toast.success(`${selectedUser.name} ha sido activado exitosamente`);
      setShowActivateModal(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error activating user:', error);
      toast.error('Error al activar el usuario');
    }
  };

  const handleMakeAdmin = async () => {
    if (!selectedUser) return;

    try {
      await userService.makeAdmin(selectedUser.id);
      toast.success(`${selectedUser.name} ahora es administrador`);
      setShowMakeAdminModal(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error making user admin:', error);
      toast.error('Error al hacer administrador al usuario');
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.comuna?.toLowerCase() || '').includes(searchTerm.toLowerCase());

    const matchesType = 
      userTypeFilter === 'all' ||
      (userTypeFilter === 'admin' && user.is_superuser) ||
      (userTypeFilter === 'common' && !user.is_superuser);

    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'active' && user.is_active) ||
      (statusFilter === 'inactive' && !user.is_active);

    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const endIndex = startIndex + USERS_PER_PAGE;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  const toggleDropdown = (userId: string) => {
    if (activeDropdown === userId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(userId);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });
  };

  const getTypeFilterLabel = () => {
    switch (userTypeFilter) {
      case 'admin':
        return 'Administradores';
      case 'common':
        return 'Usuarios Comunes';
      default:
        return 'Todos los tipos';
    }
  };

  const getStatusFilterLabel = () => {
    switch (statusFilter) {
      case 'active':
        return 'Usuarios Activos';
      case 'inactive':
        return 'Usuarios Inactivos';
      default:
        return 'Todos los estados';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Usuarios</h1>
        <p className="text-gray-600">Gestiona los usuarios de la plataforma</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar usuarios..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-white focus:ring focus:ring-blue-200 focus:border-blue-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-3">
          {/* User Type Filter */}
          <div className="relative">
            <button 
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
            >
              <Filter size={18} />
              <span>{getTypeFilterLabel()}</span>
              <ChevronDown size={16} />
            </button>
            <select
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              value={userTypeFilter}
              onChange={(e) => setUserTypeFilter(e.target.value as 'all' | 'admin' | 'common')}
            >
              <option value="all">Todos los tipos</option>
              <option value="admin">Administradores</option>
              <option value="common">Usuarios Comunes</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <button 
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
            >
              <UserCheck size={18} />
              <span>{getStatusFilterLabel()}</span>
              <ChevronDown size={16} />
            </button>
            <select
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
            >
              <option value="all">Todos los estados</option>
              <option value="active">Usuarios Activos</option>
              <option value="inactive">Usuarios Inactivos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mail
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ubicación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo de Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.city}, {user.country}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.is_superuser 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user.is_superuser ? 'Admin' : 'Usuario Común'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.is_active 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.is_active ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600" 
                      onClick={() => toggleDropdown(user.id)}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    
                    {activeDropdown === user.id && (
                      <div className="absolute right-6 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                        <Link
                          to={`/users/${user.id}`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Eye size={16} className="mr-2" />
                          Ver detalles
                        </Link>
                        
                        {/* Make Admin Option - Only show for active, non-admin users */}
                        {!user.is_superuser && user.is_active && (
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowMakeAdminModal(true);
                              setActiveDropdown(null);
                            }}
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-50"
                          >
                            <UserCog size={16} className="mr-2" />
                            Hacer administrador
                          </button>
                        )}
                        
                        {/* Admin Status Display - Show for existing admins */}
                        {user.is_superuser && (
                          <div className="flex items-center px-4 py-2 text-sm text-gray-400">
                            <UserCog size={16} className="mr-2" />
                            Es administrador
                          </div>
                        )}
                        
                        {/* Inactive User Admin Restriction - Show explanation for inactive users */}
                        {!user.is_superuser && !user.is_active && (
                          <div className="flex items-center px-4 py-2 text-sm text-gray-400">
                            <UserCog size={16} className="mr-2" />
                            <span className="text-xs">Activar para hacer admin</span>
                          </div>
                        )}
                        
                        {/* Deactivate/Activate Actions */}
                        {user.is_active ? (
                          <button 
                            onClick={() => {
                              setSelectedUser(user);
                              setShowDeactivateModal(true);
                              setActiveDropdown(null);
                            }}
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                          >
                            <UserX size={16} className="mr-2" />
                            Desactivar usuario
                          </button>
                        ) : (
                          <button 
                            onClick={() => {
                              setSelectedUser(user);
                              setShowActivateModal(true);
                              setActiveDropdown(null);
                            }}
                            className="flex items-center w-full text-left px-4 py-2 text-sm text-emerald-600 hover:bg-gray-50"
                          >
                            <UserCheck size={16} className="mr-2" />
                            Activar usuario
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="hidden sm:block">
            <p className="text-sm text-gray-700">
              Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
              <span className="font-medium">
                {Math.min(endIndex, filteredUsers.length)}
              </span>{' '}
              de <span className="font-medium">{filteredUsers.length}</span> resultados
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
            >
              Anterior
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>

      {/* Make Admin Modal */}
      {showMakeAdminModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Confirmar acción</h3>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres hacer administrador a <span className="font-semibold">{selectedUser.name}</span>?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowMakeAdminModal(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleMakeAdmin}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deactivate User Modal */}
      {showDeactivateModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <UserX className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Desactivar Usuario</h3>
            </div>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres desactivar a <span className="font-semibold">{selectedUser.name}</span>? 
              Esta acción desactivará su cuenta y no podrá acceder a la plataforma.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowDeactivateModal(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeactivateUser}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center space-x-2"
              >
                <UserX size={16} />
                <span>Desactivar Usuario</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Activate User Modal */}
      {showActivateModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Activar Usuario</h3>
            </div>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres activar a <span className="font-semibold">{selectedUser.name}</span>? 
              Esta acción reactivará su cuenta y podrá acceder nuevamente a la plataforma.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowActivateModal(false);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleActivateUser}
                className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 flex items-center space-x-2"
              >
                <UserCheck size={16} />
                <span>Activar Usuario</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;