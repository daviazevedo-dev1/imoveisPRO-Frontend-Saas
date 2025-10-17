import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { FaBed, FaBath, FaRulerCombined, FaArrowLeft } from 'react-icons/fa';

interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  address: string;
  type: 'aluguel' | 'venda';
  image_path: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
}

const PropertyDetails = () => {
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();

  const API_URL = 'http://localhost:3001';

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      setError(null);
      api.get(`/properties/${id}`)
        .then(response => {
          setProperty(response.data);
        })
        .catch(err => {
          console.error("Erro ao buscar detalhes do imóvel:", err);
          setError("Imóvel não encontrado ou ocorreu um erro.");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [id]);

  if (isLoading) {
    return <div style={{textAlign: 'center', padding: '2rem'}}>Carregando...</div>;
  }

  if (error || !property) {
    return <div style={{textAlign: 'center', padding: '2rem'}} className="error-message">{error}</div>;
  }

  return (
    <div className="property-details-page">
      <Link to="/" className="back-link"><FaArrowLeft /> Voltar para o catálogo</Link>
      
      <div className="details-header">
        <h1>{property.title}</h1>
        <p className="address">{property.address}</p>
      </div>
      
      <div className="details-gallery">
        {property.image_path ? (
          <img src={`${API_URL}/${property.image_path.replace(/\\/g, '/')}`} alt={property.title} />
        ) : (
          <div className="image-placeholder"><span>Sem Imagem</span></div>
        )}
      </div>

      <div className="details-content-layout">
        <div className="main-content">
          <h2>Descrição</h2>
          <p className="description-text">{property.description}</p>
        </div>
        <aside className="sidebar-content">
          <div className="summary-card">
            <span className="price">R$ {property.price.toLocaleString('pt-BR')}</span>
            <span className="type">{property.type}</span>
            <div className="card-stats">
              {property.bedrooms && property.bedrooms > 0 && <span><FaBed /> {property.bedrooms} {property.bedrooms > 1 ? 'quartos' : 'quarto'}</span>}
              {property.bathrooms && property.bathrooms > 0 && <span><FaBath /> {property.bathrooms} {property.bathrooms > 1 ? 'banheiros' : 'banheiro'}</span>}
              {property.area && property.area > 0 && <span><FaRulerCombined /> {property.area} m²</span>}
            </div>
            <button className="contact-button">Entrar em Contato</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetails;