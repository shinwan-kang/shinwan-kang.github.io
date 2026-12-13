// 공격 시나리오 데모: 단계 버튼을 누르면 그 단계 설명만 보여 줌 (데모가 있는 페이지에서만 동작)
const flow = document.querySelectorAll('.flow button');
flow.forEach(b => b.addEventListener('click', () => {
  flow.forEach(x => x.classList.remove('on'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
  b.classList.add('on');
  document.getElementById(b.dataset.panel).classList.add('on');
}));
// 자바스크립트가 동작하면 "단계별로 하나씩 보기" 모드로 바꿈
document.documentElement.classList.remove('no-js');
