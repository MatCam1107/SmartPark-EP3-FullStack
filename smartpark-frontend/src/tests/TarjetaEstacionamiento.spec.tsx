import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { MemoryRouter } from 'react-router-dom';
import TarjetaEstacionamiento from '../components/molecules/TarjetaEstacionamiento';

describe('TarjetaEstacionamiento - Pruebas Unitarias (Renderizado, Props y Eventos)', () => {
  let container: HTMLDivElement;

  const propsMock = {
    codigo: 'EST001',
    nombre: 'Estacionamiento Centro',
    descripcion: 'Estacionamiento ubicado en el centro de la ciudad.',
    precio: 1500,
    espaciosDisponibles: 10,
    imagen: '/estacionamiento-centro.jpg',
  };

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  // 1. Prueba de Renderizado y Propiedades (Props)
  it('debe renderizar correctamente los datos recibidos por props', () => {
    const root = createRoot(container);

    act(() => {
      root.render(
        <MemoryRouter>
          <TarjetaEstacionamiento
            {...propsMock}
            onAgregar={() => {}}
          />
        </MemoryRouter>
      );
    });

    expect(container.textContent).toContain('Estacionamiento Centro');
    expect(container.textContent).toContain('$1500');
    expect(container.textContent).toContain('Espacios disponibles: 10');

    act(() => {
      root.unmount();
    });
  });

  // 2. Prueba de Eventos (onClick) y Propiedades de función
  it('debe ejecutar la función onAgregar al hacer clic en el botón Añadir', () => {
    const root = createRoot(container);
    const onAgregarSpy = jasmine.createSpy('onAgregar');

    act(() => {
      root.render(
        <MemoryRouter>
          <TarjetaEstacionamiento
            {...propsMock}
            onAgregar={onAgregarSpy}
          />
        </MemoryRouter>
      );
    });

    const botonAnadir = Array.from(container.querySelectorAll('button')).find(
      (btn) => btn.textContent?.trim() === 'Añadir'
    );

    expect(botonAnadir).toBeDefined();

    act(() => {
      botonAnadir?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(onAgregarSpy).toHaveBeenCalledTimes(1);

    act(() => {
      root.unmount();
    });
  });
});