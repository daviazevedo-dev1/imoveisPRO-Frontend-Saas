import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContextTEMP';
import { useNavigate } from 'react-router-dom';

interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  address: string;
  type: 'aluguel' | 'venda';
  image_path?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
}

const AdminDashboard = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    address: '',
    type: 'venda' as 'aluguel' | 'venda',
    bedrooms: 0,
    bathrooms: 0,
    area: 0,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const fetchProperties = async () => {
    try {
      const response = await api.get('/properties');
      setProperties(response.data.properties); 
    } catch (error) {
      console.error('Erro ao buscar imóveis:', error);
      toast.error('Erro ao carregar imóveis.');
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      fetchProperties();
    }
  }, [isAuthenticated, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ title: '', description: '', price: 0, address: '', type: 'venda', bedrooms: 0, bathrooms: 0, area: 0 });
    setImageFile(null);
    const fileInput = document.getElementById('image') as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
        data.append(key, String(value));
    });

    if (imageFile) {
        data.append('image', imageFile);
    }

    try {
      if (editingId) {
        await api.put(`/properties/${editingId}`, formData);
        toast.success('Imóvel atualizado com sucesso!');
      } else {
        await api.post('/properties', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Imóvel cadastrado com sucesso!');
      }
      resetForm();
      fetchProperties();
    } catch (error) {
      console.error('Erro ao salvar imóvel:', error);
      toast.error('Erro ao salvar imóvel. Tente novamente.');
    }
  };

  const handleEdit = (property: Property) => {
    window.scrollTo(0, 0);
    setEditingId(property.id);
    setFormData({
      title: property.title,
      description: property.description,
      price: property.price,
      address: property.address,
      type: property.type,
      bedrooms: property.bedrooms || 0,
      bathrooms: property.bathrooms || 0,
      area: property.area || 0,
    });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este imóvel? Esta ação é irreversível.')) {
      try {
        await api.delete(`/properties/${id}`);
        toast.success('Imóvel excluído com sucesso!');
        fetchProperties();
      } catch (error) {
        console.error('Erro ao excluir imóvel:', error);
        toast.error('Erro ao excluir imóvel. Tente novamente.');
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Painel de Administração</h1>
        <p>Adicione, edite ou remova os imóveis da plataforma.</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h2 style={{marginTop: 0, border: 'none', padding: 0}}>{editingId ? 'Editar Imóvel' : 'Cadastrar Novo Imóvel'}</h2>
          
          <div className="form-group">
            <label htmlFor="title">Título do Anúncio</label>
            <input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Ex: Apartamento Moderno no Centro" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Descrição</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Descreva as características e diferenciais do imóvel" rows={4} required />
          </div>

          <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
            <div className="form-group" style={{flex: 1, minWidth: '120px'}}>
              <label htmlFor="bedrooms">Quartos</label>
              <input id="bedrooms" name="bedrooms" type="number" value={formData.bedrooms} onChange={handleInputChange} placeholder="Ex: 3" />
            </div>
            <div className="form-group" style={{flex: 1, minWidth: '120px'}}>
              <label htmlFor="bathrooms">Banheiros</label>
              <input id="bathrooms" name="bathrooms" type="number" value={formData.bathrooms} onChange={handleInputChange} placeholder="Ex: 2" />
            </div>
            <div className="form-group" style={{flex: 1, minWidth: '120px'}}>
              <label htmlFor="area">Área (m²)</label>
              <input id="area" name="area" type="number" value={formData.area} onChange={handleInputChange} placeholder="Ex: 120" />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="price">Preço (R$)</label>
            <input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} placeholder="Ex: 350000" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Endereço</label>
            <input id="address" name="address" value={formData.address} onChange={handleInputChange} placeholder="Ex: Rua das Flores, 123, Bairro Jardim" required />
          </div>

          <div className="form-group">
            <label htmlFor="type">Tipo de Contrato</label>
            <select id="type" name="type" value={formData.type} onChange={handleInputChange}>
              <option value="venda">Venda</option>
              <option value="aluguel">Aluguel</option>
            </select>
          </div>

          {!editingId && (
            <div className="form-group">
              <label htmlFor="image">Imagem Principal</label>
              <input type="file" id="image" name="image" onChange={handleFileChange} />
            </div>
          )}

          <button type="submit" className="form-button">{editingId ? 'Salvar Alterações' : 'Cadastrar Imóvel'}</button>
          {editingId && <button type="button" onClick={resetForm} className="form-button secondary">Cancelar Edição</button>}
        </form>
      </div>

      <h2 className="section-title">Imóveis Cadastrados</h2>
      <div className="admin-table-container">
        {properties.length === 0 ? (
          <p style={{textAlign: 'center', color: 'var(--color-text-secondary)'}}>Nenhum imóvel cadastrado ainda.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Endereço</th>
                <th>Preço</th>
                <th>Tipo</th>
                <th style={{textAlign: 'right'}}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(prop => (
                <tr key={prop.id}>
                  <td data-label="Título">{prop.title}</td>
                  <td data-label="Endereço">{prop.address}</td>
                  <td data-label="Preço">R$ {prop.price.toLocaleString('pt-BR')}</td>
                  <td data-label="Tipo">{prop.type}</td>
                  <td data-label="Ações" className="actions">
                    <button onClick={() => handleEdit(prop)} className="action-button edit">Editar</button>
                    <button onClick={() => handleDelete(prop.id)} className="action-button delete">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;