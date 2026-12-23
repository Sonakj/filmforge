import { site } from '../config/site';
import './Logo.css';

/**
 * Compact brand lockup: the original emblem crop + a text treatment that
 * mirrors the logo's wide, brushed-metal wordmark. Used where the full
 * logo would be too large (navigation, footer, menus).
 */
export default function Logo({ size = 'md', withText = true }) {
  return (
    <span className={`logo logo--${size}`}>
      <img className="logo__emblem" src={site.brand.emblem} alt={withText ? '' : 'FILMFORGE'} width="900" height="545" />
      {withText && (
        <span className="logo__text">
          <span className="logo__word" aria-hidden="true">FILMF<span className="logo__o" aria-hidden="true" />RGE</span>
          <span className="sr-only">FILMFORGE</span>
        </span>
      )}
    </span>
  );
}
