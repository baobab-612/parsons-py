document.addEventListener('DOMContentLoaded', function () {
  var initial =
    'def is_true(boolean_value):\n' +
    '  if boolean_value:\n' +
    '    return True\n' +
    '  return False\n' +
    '  return true #distractor\n';

  function displayErrors(fb) {
    if (fb && fb.errors && fb.errors.length > 0) {
      alert(fb.errors[0]);
    }
  }

  // Verifica che gli elementi DOM esistano
  if (!document.getElementById('sortable') || !document.getElementById('sortableTrash')) {
    console.error('Manca #sortable o #sortableTrash nel DOM.');
    return;
  }

  var parson = new ParsonsWidget({
    sortableId: 'sortable',
    trashId: 'sortableTrash',
    max_wrong_lines: 1,
    feedback_cb: displayErrors
  });

  parson.init(initial);
  parson.shuffleLines();

  // Bottoni
  $('#newInstanceLink').on('click', function (e) {
    e.preventDefault();
    parson.shuffleLines();
  });

  $('#feedbackLink').on('click', function (e) {
    e.preventDefault();
    parson.getFeedback();
  });
});
