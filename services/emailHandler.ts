type EmailSendingHandlerParams = {
  email: string;
  fullName: string;
  workshopTitle: string;
  workshopDate?: string | null;
  workshopLocation?: string | null;
  discordInvite: string;
};

export default async function emailSendingHandler({
  email,
  fullName,
  workshopTitle,
  workshopDate,
  workshopLocation,
  discordInvite,
}: EmailSendingHandlerParams) {
  try {
    if (!email || !fullName || !workshopTitle || !discordInvite) {
      console.error("Missing required email parameters");
      return;
    }

    const response = await fetch("/api/mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName,
        workshopTitle,
        workshopDate: workshopDate ?? "",
        workshopLocation: workshopLocation ?? "",
        userEmail: email,
        discordInvite,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error("Failed to send confirmation email:", body);
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Unknown error while sending email");
    }
  }
}
