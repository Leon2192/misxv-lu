export default function ClosingBanner() {
  return (
    <div className="closing-banner alignfull">
      <img
        src={`${import.meta.env.BASE_URL}gracias.jpeg`}
        alt="Gracias por acompañarme en este momento tan especial. Lu."
        width="1254"
        height="1254"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
