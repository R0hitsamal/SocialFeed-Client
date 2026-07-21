const Footer = () => {
  return (
    <footer className="sf-footer">
      <div className="container">
        © {new Date().getFullYear()} SocialFeed. Built for conversations that don't wait.
      </div>
    </footer>
  );
};

export default Footer;