interface MenuBarProps {}

export function MenuBar({}: MenuBarProps) {
  return (
    <div className="menu-bar">
      <a href="#" className="menu-item">
        File
      </a>
      <a href="#" className="menu-item">
        Edit
      </a>
      <a href="#" className="menu-item">
        View
      </a>
      <a href="#" className="menu-item">
        Help
      </a>
    </div>
  );
}
