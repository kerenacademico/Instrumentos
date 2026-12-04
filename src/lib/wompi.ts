import "server-only";
import { createHash } from "node:crypto";

interface WompiConfiguration {
  publicKey: string;
  privateKey: string;
  integritySecret: string;
  apiUrl: string;
}

type WompiConfigurationResult =
  | { config: WompiConfiguration; error?: never }
  | { config?: never; error: string };

export function getWompiConfiguration(): WompiConfigurationResult {
  const publicKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY?.trim();
  const privateKey = process.env.WOMPI_PRIVATE_KEY?.trim();
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET?.trim();
  const missing = [
    !publicKey && "NEXT_PUBLIC_WOMPI_PUBLIC_KEY",
    !privateKey && "WOMPI_PRIVATE_KEY",
    !integritySecret && "WOMPI_INTEGRITY_SECRET",
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0) {
    return {
      error: `Faltan variables de entorno de Wompi: ${missing.join(", ")}.`,
    };
  }
  if (!publicKey || !privateKey || !integritySecret) {
    return { error: "La configuración de Wompi está incompleta." };
  }

  const environment = publicKey.startsWith("pub_test_")
    ? "test"
    : publicKey.startsWith("pub_prod_")
      ? "production"
      : null;
  const privateEnvironment =
    privateKey.startsWith("prv_test_") || privateKey.startsWith("priv_test_")
      ? "test"
      : privateKey.startsWith("prv_prod_") ||
          privateKey.startsWith("priv_prod_")
        ? "production"
        : null;
  const integrityEnvironment = integritySecret.startsWith("test_integrity_")
    ? "test"
    : integritySecret.startsWith("prod_integrity_")
      ? "production"
      : null;

  if (!environment || !privateEnvironment || !integrityEnvironment) {
    return {
      error:
        "Las llaves pública, privada y de integridad de Wompi deben tener prefijos válidos de prueba o producción.",
    };
  }

  if (
    environment !== privateEnvironment ||
    environment !== integrityEnvironment
  ) {
    return {
      error:
        "Las llaves pública, privada y de integridad de Wompi deben pertenecer al mismo entorno.",
    };
  }

  return {
    config: {
      publicKey,
      privateKey,
      integritySecret,
      apiUrl:
        environment === "test"
          ? "https://sandbox.wompi.co/v1"
          : "https://production.wompi.co/v1",
    },
  };
}

export function createIntegritySignature(
  reference: string,
  amountInCents: number,
  integritySecret: string
): string {
  return createHash("sha256")
    .update(`${reference}${amountInCents}COP${integritySecret}`)
    .digest("hex");
}
