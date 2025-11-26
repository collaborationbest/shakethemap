import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Get cookies from request
    const cookies = request.cookies;
    const accessToken = cookies.get("access_token")?.value;

    if (!accessToken) {
      return NextResponse.json({ error: "No access token found" }, { status: 401 });
    }

    // Call backend API to get current user
    const apiUrl = process.env.NEXT_SERVER_API_URL;

    console.log("🔍 [user.current] apiUrl:", apiUrl);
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

    // Return user data in the expected format
    return NextResponse.json({
      id: data.data.id,
      email: data.data.email,
      role: data.data.role,
      name: data.data.name,
      companyName: data.data.companyName,
      credits: data.data.credits,
    });
  } catch (error) {
    console.error("Error fetching current user:", error);
    return NextResponse.json({ error: "Failed to fetch user data" }, { status: 500 });
  }
}
