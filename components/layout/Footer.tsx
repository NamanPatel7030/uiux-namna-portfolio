export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer wrap">
      <div className="footer__row">
        <div>
          © {year} Naman Gundaniya / UI/UX Designer &amp; Design Systems
          Specialist
        </div>
        <div>
          Designed &amp; built in Figma → code · Rajkot, India · Remote
          worldwide
        </div>
      </div>
    </footer>
  );
}