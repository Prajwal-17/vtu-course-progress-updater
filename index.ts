import wasteMgmnt from "./Municipal_Solid_Waste_Management.json";
import enterprenurship from "./Understanding_Incubation_and_Enterprenurship.json";

const current_time_seconds = 500000;
const total_duration_seconds = 1127;
const seconds_just_watched = 60;

const cookie =
  "_ga_MJTJX7H8L6=GS2.1.s1752585222$o1$g1$t1752585250$j32$l0$h0; ext_name=ojplmecpdpgccookcobabopnaifgidhf; _ga=GA1.1.1634634178.1752585222; _ga_KE6ZZK8CJR=GS2.1.s1767598743$o1$g0$t1767598752$j51$l0$h1590381794; laravel_cookie_consent=1; sidebar_state=true; twk_uuid_694d1e3405c9f8197dcc2041=%7B%22uuid%22%3A%221.PUvbe6Lt0kdNNsaHTovkFfJSsfFPFJdjLglhWNeJJw31WVLsaxlQKN4q9BN2SykfhsJOvQx86CVAxvuZjH4gXn88cgpZZudbm85AZOnGTmdzou4ff%22%2C%22version%22%3A3%2C%22domain%22%3A%22vtu.ac.in%22%2C%22ts%22%3A1776952198246%7D; TawkConnectionTime=1776954881188; access_token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vb25saW5lLnZ0dS5hYy5pbi9hcGkvdjEvYXV0aC9yZWZyZXNoIiwiaWF0IjoxNzc2OTc2ODE5LCJleHAiOjE3NzY5ODA0MTksIm5iZiI6MTc3Njk3NjgxOSwianRpIjoienY4UU1vb0lFcnpaT20zdiIsInN1YiI6IjcwMjM0IiwicHJ2IjoiMjNiZDVjODk0OWY2MDBhZGIzOWU3MDFjNDAwODcyZGI3YTU5NzZmNyIsInR5cGUiOiJyZWZyZXNoIn0.xnZMvWiGSBpVffvRq0w0-shSc7eHMAbq8cjnothwCtQ; refresh_token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vb25saW5lLnZ0dS5hYy5pbi9hcGkvdjEvYXV0aC9yZWZyZXNoIiwiaWF0IjoxNzc2OTc2ODE5LCJleHAiOjE3NzY5OTY5NzksIm5iZiI6MTc3Njk3NjgxOSwianRpIjoiVWlaR3pkQjh3OWcxbkpNYyIsInN1YiI6IjcwMjM0IiwicHJ2IjoiMjNiZDVjODk0OWY2MDBhZGIzOWU3MDFjNDAwODcyZGI3YTU5NzZmNyIsInR5cGUiOiJyZWZyZXNoIn0.w9kp9brwztU_I4A4-EBmK2WZ6tKD9hwEqgfoRUIMDrU";

async function wasteMgmntScript() {
  const wasteMgmntLessons = wasteMgmnt.data.lessons;

  for (const lessons of wasteMgmntLessons) {
    for (const lecture of lessons.lectures) {
      let isComplete = false;
      let attempts = 0;

      while (!isComplete && attempts < 35) {
        try {
          // slight delay btw req
          await new Promise((resolve) => setTimeout(resolve, 300));
          const response = await fetch(
            `https://online.vtu.ac.in/api/v1/student/my-courses/1-municipal-solid-waste-management/lectures/${lecture.id}/progress`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                "Accept-Language": "en-US,en;q=0.9",
                "X-Requested-With": "XMLHttpRequest",
                "User-Agent":
                  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36",
                Cookie: cookie,
                Origin: "https://online.vtu.ac.in",
                Referer:
                  "https://online.vtu.ac.in/student/learning/1-municipal-solid-waste-management",
                "Accept-Encoding": "gzip, deflate, br",
                Priority: "u=1, i",
                Connection: "keep-alive",
              },
              body: JSON.stringify({
                current_time_seconds,
                total_duration_seconds,
                seconds_just_watched,
              }),
            },
          );

          if (!response.ok) {
            console.log(`❌ Something went wrong`);
            break;
          }

          const data = (await response.json()) as any;

          if (data.code === "TOKEN_EXPIRED") {
            console.log("❌ [TOKEN EXPIRED] Update your cookie and restart.");
            return;
          }

          if (data.code === "PROGRESS_UPDATED" && data.data.percent >= 100) {
            console.log(
              `ID: ${lecture.id} | ${lecture.title} | Attempts: ${attempts} COMPLETED ✔`,
            );
            isComplete = true;
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
  }
}

async function enterprenurshipScript() {
  const enterprenurshipLessons = enterprenurship.data.lessons;

  for (const lessons of enterprenurshipLessons) {
    for (const lecture of lessons.lectures) {
      let isComplete = false;
      let attempts = 0;

      while (!isComplete && attempts < 35) {
        try {
          // slight delay btw req
          await new Promise((resolve) => setTimeout(resolve, 300));
          const response = await fetch(
            `https://online.vtu.ac.in/api/v1/student/my-courses/1-understanding-incubation-and-enterprenurship/lectures/${lecture.id}/progress`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                "Accept-Language": "en-US,en;q=0.9",
                "X-Requested-With": "XMLHttpRequest",
                "User-Agent":
                  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36",
                Cookie: cookie,
                Origin: "https://online.vtu.ac.in",
                Referer:
                  "https://online.vtu.ac.in/student/learning/1-understanding-incubation-and-enterprenurship",
                "Accept-Encoding": "gzip, deflate, br",
                Priority: "u=1, i",
                Connection: "keep-alive",
              },
              body: JSON.stringify({
                current_time_seconds,
                total_duration_seconds,
                seconds_just_watched,
              }),
            },
          );

          if (!response.ok) {
            console.log(`❌ Something went wrong`);
            break;
          }

          const data = (await response.json()) as any;

          if (data.code === "TOKEN_EXPIRED") {
            console.log("❌ [TOKEN EXPIRED] Update your cookie and restart.");
            return;
          }

          if (data.code === "PROGRESS_UPDATED" && data.data.percent >= 100) {
            console.log(
              `ID: ${lecture.id} | ${lecture.title} | Attempts: ${attempts} COMPLETED ✔`,
            );
            isComplete = true;
            attempts += 1;
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
  }
}

wasteMgmntScript();
enterprenurshipScript();
