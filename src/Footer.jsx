function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>Copyright ⓒ {year} by Henry</p>
    </footer>
  );
}

export default Footer;
