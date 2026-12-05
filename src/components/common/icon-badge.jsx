function IconBadge({
  icon: Icon,
  backgroundColor,
  borderColor = "border-secondary",
  iconColor ="text-secondary"
}) {
  return (
    <div
      className={`flex size-10 items-center justify-center rounded border ${backgroundColor} ${borderColor}`}
    >
      <Icon size={20} strokeWidth={1.8} className={`${iconColor}`} />
    </div>
  );
}

export default IconBadge;