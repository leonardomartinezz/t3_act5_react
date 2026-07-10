import { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';

export function ListaTareas() {
  const [completado, setCompletado] = useState(false);
  const lista = ["Hacer la actividad 5", "Subir los cambios a GitHub"];

  return (
    // Agregamos textAlign: 'left' para arreglar el centrado raro que trae Vite por defecto
    <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'left' }}>
      <h1>Actividad 5</h1>
      
      <button 
        onClick={() => setCompletado(!completado)}
        style={{ marginBottom: '20px', padding: '8px 16px', cursor: 'pointer' }}
      >
        {completado ? 'Desmarcar todo' : 'Marcar todo como listo'}
      </button>

      {/* listStyle: 'none' quita los puntitos feos que se veían en tu captura */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {lista.map((elemento, index) => (
          <ItemTarea 
            key={index} 
            texto={elemento} 
            estaListo={completado} // <--- Ahora sí le pasamos el estado a la lista
          />
        ))}
      </ul>
    </div>
  );
}

// El componente hijo ahora reacciona a las props
function ItemTarea(props) {
  return (
    <li style={{ margin: '10px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
      {/* Si está listo muestra la palomita verde, si no, un círculo gris */}
      {props.estaListo ? (
        <CheckCircle size={20} color="green" />
      ) : (
        <Circle size={20} color="gray" />
      )}
      
      {/* Si está listo, tacha el texto */}
      <span style={{ textDecoration: props.estaListo ? 'line-through' : 'none', color: props.estaListo ? 'gray' : 'white' }}>
        {props.texto}
      </span>
    </li>
  );
}