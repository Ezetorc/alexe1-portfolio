export function scrollToSection (
  elementId: string,
  event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  pageTitle?: string
): void {
  const element = document.getElementById(elementId)

  if (event) {
    event.preventDefault()
  }
  if (pageTitle) {
    document.title = pageTitle
  }
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
