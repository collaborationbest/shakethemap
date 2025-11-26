"use client";

import { ArrowLeft, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CreditPack {
  id: number;
  name: string;
  credits: number;
  price: string;
  description: string;
}

interface PurchaseHistory {
  id: number;
  packName: string;
  purchaseDate: string;
  priceIncludingTax: string;
  invoiceNumber: string;
}

export default function CreditsPage() {
  const router = useRouter();

  const creditPacks: CreditPack[] = [
    {
      id: 1,
      name: "",
      credits: 100,
      price: "24,99 € TTC",
      description: "",
    },
    {
      id: 2,
      name: "",
      credits: 100,
      price: "24,99 € TTC",
      description: "",
    },
    {
      id: 3,
      name: "",
      credits: 100,
      price: "24,99 € TTC",
      description: "",
    },
  ];

  const purchaseHistory: PurchaseHistory[] = [
    {
      id: 1,
      packName: "Pack Pro",
      purchaseDate: "15/12/2024",
      priceIncludingTax: "79,99 €",
      invoiceNumber: "FAC-2024-001",
    },
    {
      id: 2,
      packName: "Pack Starter",
      purchaseDate: "01/11/2024",
      priceIncludingTax: "29,99 €",
      invoiceNumber: "FAC-2024-002",
    },
    {
      id: 3,
      packName: "Pack Premium",
      purchaseDate: "20/10/2024",
      priceIncludingTax: "149,99 €",
      invoiceNumber: "FAC-2024-003",
    },
  ];

  const handleBuyPack = (packId: number) => {
    console.log(`Acheter le pack ${packId}`);
  };

  const handleDownloadInvoice = (invoiceNumber: string) => {
    console.log(`Télécharger la facture ${invoiceNumber}`);
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header avec bouton retour */}
        <div className="mb-8 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100"
              style={{ borderRadius: "16px" }}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <p className="mb-1 text-gray-500 text-sm">voici la liste de</p>
              <h1
                className="changa-one text-gray-900"
                style={{
                  fontWeight: 400,
                  fontSize: "56px",
                  lineHeight: "100%",
                  letterSpacing: "1%",
                }}
              >
                Mes crédits
              </h1>
            </div>
          </div>
          <div className="ml-8">
            <Card className="transition-shadow duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="space-y-2">
                  <p className="text-gray-600 text-sm">Solde actuel</p>
                  <p className="changa-one text-3xl text-gray-900">125 crédits</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Ligne 2: 3 offres de packs */}
        <div className="mb-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {creditPacks.map((pack) => (
              <Card
                key={pack.id}
                className="transition-shadow duration-300 hover:shadow-lg"
                style={{
                  border: "1px solid #ECECEC",
                  borderRadius: "32px",
                  backgroundColor: pack.id === 1 ? "#FFED00" : "white",
                }}
              >
                <CardContent className="space-y-4 text-center">
                  <div className="pt-6">
                    <p className="text-gray-900 text-sm">{pack.price}</p>
                  </div>
                  <div>
                    <p
                      className="changa-one text-gray-900"
                      style={{
                        fontWeight: 400,
                        fontSize: "56px",
                        lineHeight: "100%",
                        letterSpacing: "1%",
                      }}
                    >
                      {pack.credits}
                    </p>
                    <p
                      className="changa-one text-gray-600"
                      style={{
                        fontWeight: 400,
                        fontSize: "32px",
                        lineHeight: "98%",
                        letterSpacing: "1%",
                        color: "#1D0F02",
                      }}
                    >
                      crédits
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 font-medium text-gray-900 text-sm">Équivaut à :</p>
                    <div className="space-y-1 text-gray-700 text-sm">
                      <p>5 offres publiées</p>
                      <p>25 messages candidats</p>
                      <p>3 recherches aux alentours</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleBuyPack(pack.id)}
                    className="w-full border-2 border-black bg-white text-black hover:bg-gray-50"
                    style={{ borderRadius: "16px" }}
                  >
                    Acheter
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Ligne 3: Historique des achats */}
        <div>
          <h2 className="mb-6 font-bold text-2xl text-gray-900">Historique des achats</h2>
          <Card>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-gray-200 border-b">
                      <th className="px-4 py-4 text-left font-semibold text-gray-900">
                        Nom du pack
                      </th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-900">Acheté le</th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-900">TTC</th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-900">
                        N° de facture
                      </th>
                      <th className="px-4 py-4 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchaseHistory.map((purchase) => (
                      <tr
                        key={purchase.id}
                        className="border-gray-100 border-b transition-colors hover:bg-gray-50"
                      >
                        <td className="px-4 py-4">
                          <span className="font-medium text-gray-900">{purchase.packName}</span>
                        </td>
                        <td className="px-4 py-4 text-gray-600">{purchase.purchaseDate}</td>
                        <td className="px-4 py-4 text-gray-600">{purchase.priceIncludingTax}</td>
                        <td className="px-4 py-4 text-gray-600">{purchase.invoiceNumber}</td>
                        <td className="px-4 py-4">
                          <Button
                            size="sm"
                            onClick={() => handleDownloadInvoice(purchase.invoiceNumber)}
                            className="border-0 bg-gray-200 text-black hover:bg-gray-300"
                            style={{ borderRadius: "16px" }}
                          >
                            Télécharger la facture
                            <Download className="ml-2 h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
