const dialog = document.querySelector('#dialog-save');
const openDialogButton = document.querySelector('.save-button');

openDialogButton.addEventListener('click', () => dialog.showModal());

if (document.location.protocol === 'file:') {
  const floppyReferences = document.querySelectorAll('.save-button__icon use, .dialog__icon use');

  for (const reference of floppyReferences) {
    const image = document.createElementNS(reference.namespaceURI, 'image');
    const [imagePath] = reference.getAttribute('href').split('#');
    image.setAttribute('href', imagePath);
    image.setAttribute('width', '100%');
    image.setAttribute('height', '100%');
    reference.replaceWith(image);
  }
}
