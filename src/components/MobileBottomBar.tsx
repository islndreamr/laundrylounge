const MobileBottomBar = () => (
  <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border px-4 py-3 flex gap-3">
    <a
      href="#how-it-works"
      className="flex-1 text-center py-2.5 rounded-full bg-teal text-secondary-foreground font-medium text-sm focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Check Machines
    </a>
    <a
      href="#services"
      className="flex-1 text-center py-2.5 rounded-full border-2 border-primary text-primary font-medium text-sm focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Book Drop-Off
    </a>
  </div>
);

export default MobileBottomBar;
