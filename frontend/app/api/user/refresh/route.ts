import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Get cookies from request
    const cookies = request.cookies;
    const accessToken = cookies.get("access_token")?.value;
    const refreshToken = cookies.get("refresh_token")?.value;

    if (!accessToken || !refreshToken) {
      return NextResponse.json({ error: "No tokens found" }, { status: 401 });
    }

    // Call backend API to refresh user data
    const apiUrl = process.env.NEXT_SERVER_API_URL;

    console.log("🔍 [user.refresh] apiUrl:", apiUrl);
    const response = await fetch(`${apiUrl}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      if (response.status === 401) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      throw new Error(`Backend API error: ${response.status}`);
    }

    const data = await response.json();

    // Return refreshed user data
    return NextResponse.json({
      id: data.data.id,
      email: data.data.email,
      role: data.data.role,
      name: data.data.name,
      companyName: data.data.companyName,
      credits: data.data.credits,
    });
  } catch (error) {
    console.error("Error refreshing user data:", error);
    return NextResponse.json({ error: "Failed to refresh user data" }, { status: 500 });
  }
}
