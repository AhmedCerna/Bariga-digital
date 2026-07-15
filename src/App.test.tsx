import {describe, it, expect, beforeEach, vi} from 'vitest';
import {fireEvent, render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const NAIROBI = '254114347008';
const GAROWE = '252904370000';
const MOGADISHU = '252907724972';

function hrefOf(id: string): string {
  const el = document.getElementById(id);
  expect(el).not.toBeNull();
  return el!.getAttribute('href') ?? '';
}

describe('App - static content', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('renders the hero headline and primary sections', () => {
    expect(screen.getByRole('heading', {level: 1})).toHaveTextContent(
      /live in 48 hours/i,
    );
    ['hero', 'services', 'work', 'pricing', 'process', 'why-us', 'contact'].forEach(
      (id) => {
        expect(document.getElementById(id)).not.toBeNull();
      },
    );
  });

  it('renders one service card per service and three pricing plans', () => {
    expect(document.getElementById('service-card-0')).not.toBeNull();
    expect(document.getElementById('service-card-1')).not.toBeNull();
    expect(document.getElementById('service-card-2')).not.toBeNull();
    expect(document.getElementById('service-card-3')).toBeNull();

    expect(document.getElementById('pricing-starter')).not.toBeNull();
    expect(document.getElementById('pricing-business')).not.toBeNull();
    expect(document.getElementById('pricing-premium')).not.toBeNull();
  });

  it('renders a portfolio card for every project plus the CTA card', () => {
    for (let i = 0; i < 5; i++) {
      expect(document.getElementById(`work-card-${i}`)).not.toBeNull();
    }
    expect(document.getElementById('work-card-5')).toBeNull();
    expect(document.getElementById('work-card-cta')).not.toBeNull();
  });

  it('defaults the floating WhatsApp button to the Nairobi number', () => {
    expect(hrefOf('floating-whatsapp-btn')).toContain(`wa.me/${NAIROBI}`);
  });

  it('renders regional footer hotlines for every office', () => {
    expect(hrefOf('footer-phone-cta-nairobi')).toBe(`https://wa.me/${NAIROBI}`);
    expect(hrefOf('footer-phone-cta-garowe')).toBe(`https://wa.me/${GAROWE}`);
    expect(hrefOf('footer-phone-cta-mogadishu')).toBe(
      `https://wa.me/${MOGADISHU}`,
    );
  });
});

describe('App - mobile navigation', () => {
  it('toggles the mobile nav panel open and closed', async () => {
    const user = userEvent.setup();
    render(<App />);

    const panel = document.getElementById('mobile-nav-panel')!;
    expect(panel.className).toContain('max-h-0');

    await user.click(screen.getByRole('button', {name: /toggle navigation menu/i}));
    expect(panel.className).toContain('max-h-[450px]');

    await user.click(screen.getByRole('button', {name: /toggle navigation menu/i}));
    expect(panel.className).toContain('max-h-0');
  });

  it('closes the mobile panel when a nav link is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const panel = document.getElementById('mobile-nav-panel')!;
    await user.click(screen.getByRole('button', {name: /toggle navigation menu/i}));
    expect(panel.className).toContain('max-h-[450px]');

    await user.click(document.getElementById('mobile-nav-link-services')!);
    expect(panel.className).toContain('max-h-0');
  });
});

describe('App - currency toggle', () => {
  it('switches displayed pricing between KES and USD', async () => {
    const user = userEvent.setup();
    render(<App />);

    const starter = document.getElementById('pricing-starter')!;
    expect(starter).toHaveTextContent('KES 14,999');

    await user.click(document.getElementById('currency-usd-btn')!);
    expect(starter).toHaveTextContent('$119');
    expect(starter).not.toHaveTextContent('KES 14,999');

    await user.click(document.getElementById('currency-kes-btn')!);
    expect(starter).toHaveTextContent('KES 14,999');
  });

  it('encodes the selected plan and price into the plan CTA link', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(hrefOf('pricing-business-cta')).toContain('Business%20Plan%20(KES 34,999)');
    await user.click(document.getElementById('currency-usd-btn')!);
    expect(hrefOf('pricing-business-cta')).toContain('Business%20Plan%20($279)');
  });
});

describe('App - office / contact routing', () => {
  it('routes WhatsApp and currency when switching office via the header select', async () => {
    const user = userEvent.setup();
    render(<App />);

    const select = document.getElementById('header-office-select') as HTMLSelectElement;
    const starter = document.getElementById('pricing-starter')!;

    await user.selectOptions(select, '1'); // Garowe
    expect(hrefOf('floating-whatsapp-btn')).toContain(`wa.me/${GAROWE}`);
    expect(starter).toHaveTextContent('$119'); // auto USD for Somalia offices

    await user.selectOptions(select, '0'); // Nairobi
    expect(hrefOf('floating-whatsapp-btn')).toContain(`wa.me/${NAIROBI}`);
    expect(starter).toHaveTextContent('KES 14,999'); // auto KES for Kenya
  });

  it('sets the active office and currency when a hotline link is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const mogadishuLink = screen.getByRole('link', {name: /Mogadishu Office/i});
    await user.click(mogadishuLink);

    expect(hrefOf('floating-whatsapp-btn')).toContain(`wa.me/${MOGADISHU}`);
    expect(document.getElementById('pricing-starter')!).toHaveTextContent('$119');
  });
});

describe('App - interactive quote builder', () => {
  it('starts on Restaurant with the default feature selection', () => {
    render(<App />);

    const preview = document.getElementById('config-live-preview')!;
    expect(preview).toHaveTextContent('Restaurant business');
    expect(preview).toHaveTextContent('WhatsApp Ordering');
    expect(preview).toHaveTextContent('Mobile Responsive');
  });

  it('resets to the first two features when the industry changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(document.getElementById('btn-industry-hotel')!);
    const preview = document.getElementById('config-live-preview')!;
    expect(preview).toHaveTextContent('Hotel business');
    expect(preview).toHaveTextContent('High-Res Image Carousel');
    expect(preview).toHaveTextContent('Booking Inquiry Form');
    expect(preview).not.toHaveTextContent('Room Inventory Grid');
  });

  it('toggles a feature on and off in the live preview', async () => {
    const user = userEvent.setup();
    render(<App />);

    const preview = document.getElementById('config-live-preview')!;
    // btn-feature-2 = 'Google Map Location' for the Restaurant default.
    await user.click(document.getElementById('btn-feature-2')!);
    expect(preview).toHaveTextContent('Google Map Location');

    await user.click(document.getElementById('btn-feature-2')!);
    expect(preview).not.toHaveTextContent('Google Map Location');
  });

  it('shows "None Selected" once every feature is removed', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Re-selecting the current industry normalizes the selection to its first
    // two features, which are exactly btn-feature-0 and btn-feature-1.
    await user.click(document.getElementById('btn-industry-restaurant')!);
    await user.click(document.getElementById('btn-feature-0')!);
    await user.click(document.getElementById('btn-feature-1')!);
    expect(document.getElementById('config-live-preview')!).toHaveTextContent(
      'None Selected',
    );
  });

  it('reflects the client name in the preview and the WhatsApp link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = document.getElementById('input-client-name') as HTMLInputElement;
    await user.type(input, 'Garowe Plaza');

    expect(document.getElementById('config-live-preview')!).toHaveTextContent(
      "Hi Ahmed, I'm Garowe Plaza",
    );

    const href = hrefOf('quote-submit-whatsapp');
    expect(href).toContain(`wa.me/${NAIROBI}`);
    expect(decodeURIComponent(href)).toContain("Hi Ahmed, I'm Garowe Plaza");
    expect(decodeURIComponent(href)).toContain('Restaurant business');
  });

  it('greets the Somalia team once a Somalia office is routed', async () => {
    const user = userEvent.setup();
    render(<App />);

    const route = document.getElementById('input-contact-route') as HTMLSelectElement;
    await user.selectOptions(route, '2'); // Mogadishu

    const href = hrefOf('quote-submit-whatsapp');
    expect(href).toContain(`wa.me/${MOGADISHU}`);
    expect(decodeURIComponent(href)).toContain('Hi Bariga Digital Somalia');
  });
});

describe('App - scroll behaviour and smooth-scroll handlers', () => {
  it('makes the header solid after scrolling past the threshold', () => {
    render(<App />);
    const header = document.querySelector('header')!;
    expect(header.className).toContain('bg-transparent');

    Object.defineProperty(window, 'scrollY', {value: 200, writable: true});
    fireEvent.scroll(window);
    expect(header.className).toContain('backdrop-blur-md');

    Object.defineProperty(window, 'scrollY', {value: 0, writable: true});
    fireEvent.scroll(window);
    expect(header.className).toContain('bg-transparent');
  });

  it('smooth-scrolls to the target section for in-page anchors', async () => {
    const user = userEvent.setup();
    render(<App />);

    const target = document.getElementById('work')!;
    const spy = target.scrollIntoView as ReturnType<typeof vi.fn>;
    spy.mockClear();

    await user.click(document.getElementById('work-link-0')!);
    expect(spy).toHaveBeenCalledWith({behavior: 'smooth'});
  });

  it('routes the active office from the mobile contact buttons', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', {name: /toggle navigation menu/i}));
    await user.click(document.getElementById('mobile-contact-btn-garowe')!);

    expect(hrefOf('floating-whatsapp-btn')).toContain(`wa.me/${GAROWE}`);
    expect(document.getElementById('pricing-starter')!).toHaveTextContent('$119');
  });
});
