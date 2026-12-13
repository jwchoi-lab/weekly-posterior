# The Weekly Posterior 운영 안내

사이트 주소 끝에 `#manage`를 붙여 **Edit site**를 열면 코드 없이 소개글, 연락처, 멤버와 읽기 목록을 바꿀 수 있습니다. 발표는 Schedule에서 신청합니다. 멤버와 공유할 영문 안내는 [CONTRIBUTING.md](CONTRIBUTING.md)에 있습니다.

예를 들어 `https://jwchoi-lab.github.io/weekly-posterior/#manage`처럼 입력합니다. 사이트 하단에는 편집 링크가 없습니다. 주소를 아는 방문자도 로컬 초안을 만들 수 있습니다. 사이트 변경 사항을 공개하려면 저장소에 쓰기 권한이 있어야 합니다.

## 어디서 수정하나요?

| 바꿀 내용 | 화면에서 선택할 메뉴 | GitHub에 올릴 위치 |
|---|---|---|
| 홈 문구, 진행 시간, 모임 방식, 모임 장소, 일정 공지 | Edit site → Home & About | 저장소 첫 화면에 `site-data.js` |
| 대표 운영자 이름, 홈페이지와 공개 이메일 | Edit site → Organizer & contact | 같은 파일 |
| 공동 운영자와 멤버의 이름, 역할, 개인 홈페이지 | Edit site → People → Add reader 또는 Edit | 같은 파일 |
| 읽기 목록, 주제, 원문 링크, 읽기 안내 | Edit site → Reading list → Add paper 또는 Edit | 같은 파일 |
| 검토한 논문 추천과 이메일 댓글 | Edit site → Reading suggestions 또는 Comments | 같은 파일 |
| GitHub Discussions 댓글 설정 | Edit site → GitHub & comments | 같은 파일 |
| 발표 신청 | Schedule → Sign up → Continue on GitHub | 공개 Issue로 등록 |
| 발표한 논문에 노트 추가 | Schedule → Add notes | `_data/meetings/`에 JSON 파일 |
| 일정 없이 기록 추가 | Home → Write a note | `_data/meetings/` 폴더에 새 JSON 파일 |
| 기록 수정 | 해당 기록 상단 → Edit note | 기존과 같은 이름의 JSON 파일 |

## 처음 GitHub Pages에 올리기

1. ZIP을 풀고 `index.html`을 열면 첫 논문과 신청 표를 미리 볼 수 있습니다. 실제 신청은 GitHub Pages를 배포한 뒤 가능합니다. `jwchoi-lab` 계정에서 별도 GitHub 저장소를 만든다면 `weekly-posterior`라는 이름을 추천합니다. 기존 개인 홈페이지 저장소는 그대로 두세요.
2. 압축을 푼 폴더 **안의 파일과 하위 폴더 전체**를 GitHub 저장소 첫 화면의 **Add file → Upload files**로 올리고 **Commit changes**를 누릅니다. 최상위에 `index.html`, `_config.yml`, `site-data.js`와 `meetings.json`이 보여야 합니다. `assets`와 `_data/meetings/2027-01-25-holdout.json`도 포함하세요.
3. **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택합니다. **main** 브랜치와 **/ (root)**를 지정하고 **Save**를 누릅니다. GitHub Pages의 기본 Jekyll 빌드가 기록 파일을 하나의 목록으로 합칩니다.
4. **Settings → Pages**에 나온 실제 주소로 접속합니다. 사이트의 `meetings.json`을 열어 JSON 객체가 보이는지 확인합니다. 첫 논문의 제목을 찾을 때 쓰는 `"paper":"holdout"`이 들어 있어야 합니다. `site.data.meetings`라는 문구가 그대로 보이면 `.nojekyll` 파일이 남아 있는지 확인합니다.
5. 주소가 확정되면 개인 홈페이지에 이 그룹으로 연결되는 **Reading Group** 링크를 넣을 수 있습니다. 위 계정명과 저장소명을 사용하면 예상 주소는 `https://jwchoi-lab.github.io/weekly-posterior/`입니다.

## 발표 신청 받기

[Harvard Chan 학사 일정](https://hsph.harvard.edu/office/registrar/summary-planning-calendar/)에 맞춰 2027년 1월 25일부터 5월 10일까지의 월요일만 표시합니다. 2월 15일과 3월 15일은 휴회입니다. GitHub Pages에서 기간이나 휴회일을 바꾸려면 `records.js` 상단 `term`의 `first`, `last`, `breaks`를 수정하세요. 날짜는 `YYYY-MM-DD` 형식으로 적고 시작일과 마지막 날은 월요일로 정합니다.

2027년 1월 25일 첫 모임은 Moran, Blei & Ranganath의 [Holdout predictive checks for Bayesian model criticism](https://doi.org/10.1093/jrsssb/qkad105)을 읽습니다. 발표자는 신청할 수 있습니다. 첫 글은 ChatGPT가 작성한 **Pre-meeting note**입니다. 모임이 끝나면 **Edit note**에서 사전 노트 체크를 해제하고 이름과 글을 실제 기록으로 수정하세요. 파일명은 `_data/meetings/2027-01-25-holdout.json`을 유지합니다.

1. 공개 저장소의 **Settings → General → Features**에서 **Issues**가 켜져 있는지 확인하세요. 무료 GitHub 계정으로 신청할 수 있습니다. 소스 코드 쓰기 권한이나 토큰은 필요하지 않습니다. GitHub Pages 기본 도메인에서는 저장소를 자동으로 찾습니다. 별도 도메인이라면 **Edit site → GitHub & comments**에 저장소 이름을 `소유자/저장소`로 지정하세요.
2. **Schedule**에서 월요일 하나를 골라 **Sign up**을 누릅니다. 이름을 적고 논문을 선택합니다. 목록에 없으면 **Enter another paper**에서 제목과 선택 사항인 DOI 또는 링크를 입력합니다. 첫날은 이름만 입력합니다.
3. **Continue on GitHub**를 누릅니다. 새 탭에 자동으로 열린 Issue 초안의 형식을 유지하고 **Create**를 눌러야 신청이 완료됩니다. 이름과 논문, GitHub 계정이 공개됩니다. **Schedule → Refresh**로 확인합니다. 자동으로 새로 배포할 필요가 없습니다.
4. 날짜별로 가장 먼저 열린 유효한 신청을 표시합니다. 중복되면 나중 신청자는 본인의 Issue를 닫고 다른 날짜에 신청하세요. 기존 신청자의 이름을 누르면 Issue로 이동합니다. 본인 신청 취소는 **Close issue**를 누릅니다. 관리자는 원치 않는 신청을 닫을 수 있습니다. 취소 후 같은 날짜에 다른 신청이 남아 있으면 그중 가장 이른 신청이 표시됩니다.
5. 발표자와 논문이 확정된 모임 파일이 있으면 해당 내용이 신청보다 우선합니다. Schedule에는 봄학기 마지막 월요일까지 남은 모든 날짜가 한 번에 표시됩니다. 지난 공개 일정은 **Past meetings**에서 볼 수 있습니다. GitHub API를 읽을 수 없을 때는 신청 가능 여부를 확인할 수 없어 새 신청 버튼을 잠시 숨깁니다.

비공개 ChatGPT 사이트는 로그인한 방문자의 신청을 별도 데이터베이스에 저장합니다. 운영할 때는 GitHub Pages 주소 하나를 공유하세요. 두 사이트의 신청 내역은 서로 동기화되지 않습니다.

### 이전 버전이 이미 있는 경우

첫 모임용 예전 파일이 있다면 `_data/meetings/2027-01-25-breiman.json`을 삭제하고 `2027-01-25-holdout.json`을 올리세요. 기존 `_data/meetings/` 안의 실제 모임 파일은 보관하세요. 이전 예시 파일 `notes.js`와 빈 `_data/meetings/empty.json`은 더 이상 사용하지 않습니다. 별도로 수정한 `site-data.js`가 있다면 사본을 남기고 새 버전에 편집 내용을 옮깁니다. 예전 버전의 `group.js`와 `papers.js`에 직접 넣었던 내용도 새 편집기에서 옮길 수 있습니다. `.nojekyll`이 남아 있다면 지워야 기록이 표시됩니다.

기존 기록에서 요약과 본문은 다시 불러옵니다. 새 폼에서 다루지 않는 예전 항목은 화면에 표시하지 않으며, 새로 내보낸 파일에도 포함되지 않습니다. 기존 `note`만 있는 글은 편집할 때 요약을 추가하세요.

## 다음부터는 편집 화면에서

1. GitHub Pages의 `https://소유자.github.io/저장소/#manage`에서 원하는 항목을 수정합니다. 목록에 항목을 추가하거나 수정하면 대화창의 **Apply**를 누르세요. 멤버는 이름만 입력해도 됩니다. 역할을 **Co-organizer**로 지정하면 People에서 대표 운영자 다음에 표시됩니다. 작성자 이름이 일치하는 노트는 People에서 펼쳐 볼 수 있습니다.
2. **Preview changes**를 누르면 같은 탭에서 임시 화면을 볼 수 있습니다. 상단에 **Draft preview**가 보이면 아직 본인 탭에서만 보이는 상태입니다. 저장하려면 탭을 닫거나 **Exit preview**를 누르기 전에 **Edit site**로 돌아옵니다.
3. **Download site-data.js**를 누르고 내려받은 파일을 저장소 최상위에 같은 이름으로 올립니다. 파일명 끝에 `(1)`이 붙었다면 지웁니다. **Open GitHub upload**가 보이면 그 링크를 사용하세요. 변경 내용을 확인하고 **Commit changes**를 누릅니다. 보호된 브랜치에서는 새 브랜치에 올린 뒤 병합합니다.
4. 배포가 끝나면 새 탭에서 확인합니다. 모임별 기록을 건드릴 필요가 없습니다. 다른 운영자가 먼저 수정했다면 최신 사이트에서 다시 편집해 그 변경을 보존하세요.

편집기는 브라우저에서 수정본을 생성합니다. 방문자도 화면에서 초안을 만들 수 있지만, 실제 저장소에 반영할 권한은 GitHub가 관리합니다. 비공개 시안 또는 오프라인에서 만든 초안도 파일로 내보낼 수 있습니다. 오프라인 환경에서 탭 저장이 제한되면 파일을 바로 내려받으세요. 사이트에 비밀번호, GitHub 토큰, 회의 접속 정보나 비공개 명단을 적지 마세요.

## Reading list

9개 주제에 2022~2026년 자료 19편을 실었습니다. AI 주제에서 Dunson은 선택 읽기용 에세이이고, Parmigiani와 Zito의 논문은 프리프린트입니다. Clustering은 Bayesian Nonparametrics에서 찾을 수 있습니다. 논문 제목을 누르면 원문으로 가는 **Paper** 링크와 **Where to start**가 나옵니다. 읽기 목록의 주제만 바꾸려면 편집 화면의 **Reading list**에서 논문 옆 **Edit**을 누르고 **Topic**을 바꾸세요. 노트가 인용하는 논문은 **Edit → Hide from the reading list**로 목록에서 숨길 수 있습니다. 체크를 해제한 뒤 **Apply**를 누르면 다시 표시됩니다. 이전에 읽은 논문의 상세 페이지와 노트는 그대로 남습니다. 이 옵션은 비공개 설정이 아닙니다.

첫 논문은 **Model Criticism & Selection**에서 찾을 수 있습니다. 제목을 누르면 **From the group**에서 첫 사전 노트가 연결됩니다. **Paper** 링크로 학술지나 원문을 열 수 있습니다. 일부는 기관 로그인이 필요합니다.

## Meeting Notes

날짜와 이름을 확인하고 논문을 고른 뒤, 두 칸에 한두 문장씩 적습니다.

- **Summary**에는 논문이 다루는 문제와 핵심 결과를 적습니다.
- **Reflections**에는 직접 계산해 본 예, 동의하기 어려웠던 가정, 자기 연구에 적용할 아이디어 중 하나를 적습니다.

Reading list에서는 논문 제목을 누르면 읽기 팁과 **Paper** 원문 링크가 나옵니다. 같은 화면에서 **Write a note**를 누르면 해당 논문이 미리 선택됩니다.

목록에 없는 논문은 **Add another paper by DOI or link**를 선택합니다. **Look up DOI**는 Crossref에 해당 DOI를 조회합니다. 서지정보를 확인하고 필요한 항목은 직접 수정하세요. 공개된 기록의 새 논문은 주제별 목록에도 반영됩니다.

**Preview note → Download meeting file**로 받은 파일은 GitHub의 `_data/meetings/` 폴더에 올립니다. 기존 글을 수정할 때는 파일명과 ID를 유지하세요. 일정 표의 **Add notes**를 누르면 이름, 날짜, 논문이 자동 입력됩니다. 직접 입력한 논문은 빠진 서지정보를 추가하세요. 기록이 공개되어 날짜가 확정되면 신청 Issue는 정리해도 됩니다.

## 노트 제출, 논문 추천과 댓글

- **멤버의 노트**는 짧은 경우 GitHub Pages에서 **Email a review link**를 사용할 수 있습니다. 긴 노트는 내려받은 JSON 파일을 메일에 첨부합니다. 운영자는 검토 링크 또는 **Write a note → Load a saved file**로 연 뒤 확인합니다.
- **Reading list → Suggest a paper**와 노트 하단에서 펼치는 **Leave a comment**는 이메일 검토 방식입니다. 작성자가 메일 앱에서 직접 발송합니다. 검토 주소가 있는 경우 운영자가 내용을 확인한 뒤 **Add to site draft**를 누르고 **Edit site**에서 수정본을 내려받아 반영합니다. 일반 메일이면 **Edit site**에서 직접 추가합니다. 검토 링크에는 초안이 포함되므로 공유 범위에 주의하세요.
- **실시간 GitHub 댓글**을 쓰려면 공개 저장소에서 **Settings → General → Features → Discussions**를 활성화하고 [giscus 앱](https://github.com/apps/giscus)을 해당 저장소에 설치합니다. [giscus 설정 페이지](https://giscus.app/)에서 저장소와 댓글 카테고리를 선택합니다. 생성된 설정의 `data-repo`, `data-repo-id`, `data-category`, `data-category-id` 값만 **Edit site → GitHub & comments**에 입력하고 공개합니다. 각 실제 기록의 고유 ID로 토론을 구분합니다. 네 값을 모두 지우면 이메일 검토 방식으로 돌아갑니다.

## 참고 문서

[GitHub 파일 업로드](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Discussions 설정](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository) · [Jekyll 데이터 파일](https://jekyllrb.com/docs/datafiles/)

