import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('LoginPage - Pruebas Unitarias (Estado y Renderizado Condicional)', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  // 3. Prueba de Gestión del Estado (state)
  it('debe actualizar el estado de los inputs correo y contraseña cuando el usuario escribe', () => {
    const root = createRoot(container);

    act(() => {
      root.render(
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      );
    });

    const inputCorreo = container.querySelector('input[type="email"]') as HTMLInputElement;
    const inputClave = container.querySelector('input[type="password"]') as HTMLInputElement;

    act(() => {
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      )?.set;
      setter?.call(inputCorreo, 'usuario@duoc.cl');
      inputCorreo.dispatchEvent(new Event('change', { bubbles: true }));

      setter?.call(inputClave, '123456');
      inputClave.dispatchEvent(new Event('change', { bubbles: true }));
    });

    expect(inputCorreo.value).toBe('usuario@duoc.cl');
    expect(inputClave.value).toBe('123456');

    act(() => {
      root.unmount();
    });
  });

  // 4. Prueba de Renderizado Condicional (mensaje de error)
  it('debe mostrar un mensaje de error condicional si se envía un correo con dominio no permitido', () => {
    const root = createRoot(container);

    act(() => {
      root.render(
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      );
    });

    // Inicialmente no debe existir alerta de error
    expect(container.querySelector('.alert-danger')).toBeNull();

    const inputCorreo = container.querySelector('input[type="email"]') as HTMLInputElement;
    const inputClave = container.querySelector('input[type="password"]') as HTMLInputElement;
    const formulario = container.querySelector('form') as HTMLFormElement;

    act(() => {
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      )?.set;
      setter?.call(inputCorreo, 'cliente@yahoo.com');
      inputCorreo.dispatchEvent(new Event('change', { bubbles: true }));

      setter?.call(inputClave, '123456');
      inputClave.dispatchEvent(new Event('change', { bubbles: true }));
    });

    act(() => {
      formulario.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    const alertaError = container.querySelector('.alert-danger');
    expect(alertaError).not.toBeNull();
    expect(alertaError?.textContent).toContain('El correo electrónico no es válido.');

    act(() => {
      root.unmount();
    });
  });
});