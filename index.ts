import Bun from "bun";

type ActivityData = {
  "id": number;
  "title": string;
  "body": string;
}

const activityData: ActivityData[] = [
  {"id": 1, "title": "Photo uplaoded", "body": "Alice uploaded a photo"},
  {"id": 1, "title": "Photo uplaoded", "body": "Alice uploaded a photo"},
]

Bun.serve({
    routes: {
      "/activity-feed": (req) => {
        return new Response(JSON.stringify(activityData))
      }
    }
})
