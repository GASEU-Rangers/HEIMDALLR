# HEIMDALLR
HEIMDALLR NEWS WEBSITE
DIVERS STORY 데스타인의 헤임달 소속 공식 뉴스 웹사이트입니다.

## 링크

[바로가기](https://gaseu-rangers.github.io/HEIMDALLR/)

## 기사 추가 방법
1. script.js 파일을 열고 다음 코드를 찾습니다.
  const NEWS  = [
    {
      id: 1
      titel: "기사 제목", 
      category: "분류",
      date: "YYYY.MM.DD",
      image: "news-image/article-000.jpg",
      summary: "기사 요약",
      content: "기사 본문"
    }
  ];
  
3. 기존 기사 객체의 형식에 맞추어 새로운 기사를 추가합니다.
   2-1. 각 항목의 의미는 다음과 같습니다.
     id: 기사 고유 아이디
     titel: 기사 제목
     category: 기사 분류
     date: 기사 작성 날짜(기사 업로드 일)
     image: 기사 이미지 경로
     summary: 기사 요약문
     content: 기사 본문
     
5. 기사의 이미지를 추가합니다.
  프로젝트의 news-images 폴더를 엽니다.
  이후 사용할 이미지를 폴더에 넣습니다. 이때 이미지 파일명은 'news-image/article-000.jpg'과 같이 저장합니다.
  image 항목에 이미지 경로를 입력합니다. 
  이미지 파일명과 경로는 일치해야합니다.

※. 
기존 기사와 겹치지 않는 고유한 id를 사용해야합니다. 
날짜의 형태는 YYYY-MM-DD의 형태로 작성합니다.
카테고리는 기존 기사에서 사용하는 분류명을 따릅니다. 
기사 마지막 객체에소는 컴마(,)를 압력합니다. 
마지막 기사 객체 뒤에는 컴마(,)를 생략해도 됩니다.
이미지 파일을 추가했더라면, GitHub에도 함께 업로드 해야합니다. 

- 재분배 시, 0또는 최댓값을 받을 수 있습니다.

## 사용 기술
- HTML
- CSS
- JavaScript

## 배포
GitHub Pages
