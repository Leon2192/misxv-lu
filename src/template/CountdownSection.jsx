import Countdown from '../components/Countdown.jsx';
import { invitation as data } from '../data/invitation.js';

export default function CountdownSection() {
  return (
    <section id="cuenta-regresiva" className="countdown-section alignfull" aria-label="Cuenta regresiva">
      <h2>FALTAN...</h2>
      <Countdown date={data.date} />
    </section>
  );
}
