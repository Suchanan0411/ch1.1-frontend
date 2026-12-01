const student = {
  firstName: 'สุชานัน',
  lastName: 'ฉวีจันทร์',
  studentId: '6704101376',
}

function getStudent() {
  return { ...student }
}

module.exports = { getStudent }
