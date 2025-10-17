import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';

interface Property {
  id: number;
  title: string;
  price: number;
  address: string;
  type: 'aluguel' | 'venda';
  image_path: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
}

const FilterBar = ({ onFilter }: { onFilter: (filters: any) => void }) => {
  const [bairro, setBairro] = useState('');
  const [precoMin, setPrecoMin] = useState('');
  const [precoMax, setPrecoMax] = useState('');

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter({ bairro, precoMin, precoMax });
  };
  
  const clearFilters = () => {
    setBairro('');
    setPrecoMin('');
    setPrecoMax('');
    onFilter({});
  }

  return (
    <form onSubmit={handleFilterSubmit} className="filter-bar">
      <input 
        type="text" 
        placeholder="Bairro, rua ou CEP" 
        value={bairro} 
        onChange={e => setBairro(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Preço Mín." 
        value={precoMin} 
        onChange={e => setPrecoMin(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Preço Máx." 
        value={precoMax} 
        onChange={e => setPrecoMax(e.target.value)} 
      />
      <button type="submit">Filtrar</button>
      <button type="button" onClick={clearFilters} className="clear-button">Limpar</button>
    </form>
  );
};

const Pagination = ({ pagination, onPageChange }: { pagination: any, onPageChange: (page: number) => void }) => {
    if (!pagination || pagination.totalPages <= 1) return null;
  
    const pages = [];
    for (let i = 1; i <= pagination.totalPages; i++) {
      pages.push(i);
    }
  
    return (
      <nav className="pagination">
        {pages.map(page => (
          <button 
            key={page} 
            className={`page-item ${pagination.page === page ? 'active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </nav>
    );
};

const Home = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<any>(null);
  const [currentFilters, setCurrentFilters] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const API_URL = 'http://localhost:3001';

  const fetchProperties = async (filters = {}, page = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      
      const response = await api.get('/properties', { params: { ...cleanFilters, page, limit: 9 } });
      setProperties(response.data.properties);
      setPagination(response.data.pagination);
      setCurrentFilters(cleanFilters);
    } catch (err) {
      console.error("Erro ao buscar imóveis:", err);
      setError("Não foi possível carregar os imóveis. Verifique se o servidor está rodando.");
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchProperties();
  }, []);

  const handleFilter = (filters: any) => {
    fetchProperties(filters, 1);
  }

  const handlePageChange = (page: number) => {
    fetchProperties(currentFilters, page);
  }

  const renderContent = () => {
    if (isLoading) {
      return <p style={{textAlign: 'center', marginTop: '2rem'}}>Carregando imóveis...</p>;
    }

    if (error) {
      return <p className="error-message" style={{textAlign: 'center', marginTop: '2rem'}}>{error}</p>;
    }

    if (properties.length === 0) {
      return <p style={{textAlign: 'center', marginTop: '2rem', color: 'var(--color-text-secondary)'}}>Nenhum imóvel encontrado com os filtros selecionados.</p>;
    }

    return (
      <div className="property-list">
        {properties.map(property => (
          <Link to={`/imovel/${property.id}`} key={property.id} className="property-card-link">
            <article className="property-card">
              <div className="card-image-container">
                {property.image_path ? (
                  <img src={`${API_URL}/${property.image_path.replace(/\\/g, '/')}`} alt={property.title} />
                ) : (
                  <div className="image-placeholder"><span>Sem Imagem</span></div>
                )}
              </div>
              <div className="card-content">
                <h2>{property.title}</h2>
                <p className="address">{property.address}</p>
                <div className="card-stats">
                  {property.bedrooms && property.bedrooms > 0 && <span><FaBed /> {property.bedrooms} {property.bedrooms > 1 ? 'quartos' : 'quarto'}</span>}
                  {property.bathrooms && property.bathrooms > 0 && <span><FaBath /> {property.bathrooms} {property.bathrooms > 1 ? 'banheiros' : 'banheiro'}</span>}
                  {property.area && property.area > 0 && <span><FaRulerCombined /> {property.area} m²</span>}
                </div>
                <div className="card-footer">
                  <span className="price">R$ {property.price.toLocaleString('pt-BR')}</span>
                  <span className="type">{property.type}</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="page-header">
        <h1>Encontre o imóvel dos seus sonhos</h1>
        <p>Use os filtros abaixo para encontrar o lugar perfeito para você.</p>
      </div>
      
      <FilterBar onFilter={handleFilter} />
      
      {renderContent()}

      {pagination && <Pagination pagination={pagination} onPageChange={handlePageChange} />}
    </div>
  );
};

export default Home;