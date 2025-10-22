package org.jxstar.util.key;

import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

import org.jxstar.dao.DaoParam;
import org.jxstar.service.BusinessObject;
import org.jxstar.service.define.DefineDataManger;
import org.jxstar.util.DateUtil;
import org.jxstar.util.MapUtil;
import org.jxstar.util.StringUtil;
import org.jxstar.util.config.SystemVar;
import org.jxstar.util.key.CodeCreator.KeyInfo;

import com.fyj.util.FullUtil;

public class CodeUtil extends BusinessObject {

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	private FullUtil util = FullUtil.getInstance();

	public boolean checkSystemCreateCode(String code, String fun_id, Map<String, String> mpRule) {
		String serial_code = getCodeSerial(mpRule);
		String code_prefix = getCodePrefix(fun_id, mpRule);
		if (code.startsWith(code_prefix)) {
			String serialCode = code.substring(code_prefix.length(), code.length());
			if (serial_code.length() == serialCode.length()) {
				if (isNumeric(serialCode)) {
					return true;
				}
			}
		}
		return false;
	}

	public boolean doOrderCodeDeal(String code, String table_name, String fun_id, Map<String, String> mpRule) {
		String code_prefix = getCodePrefix(fun_id, mpRule);
		if (checkSystemCreateCode(code, fun_id, mpRule)) {
			String serialCode = code.substring(code_prefix.length(), code.length());
			Integer serialInt = Integer.parseInt(serialCode);
			Map<String, String> exist = util.CommomQryMap("sys_tablecode", "max_value",
					new String[] { "tenant_id", "table_name", "code_ext" },
					new String[] { "jxstar", table_name, code_prefix });
			if (exist != null && !exist.isEmpty()) {
				Integer max_value = StringUtil.toint(exist.get("max_value"));
				if (serialInt > max_value) {
					if (!util.CommomUpdate("sys_tablecode", new String[] { "max_value" },
							new String[] { "tenant_id", "table_name", "code_ext" },
							new String[] { serialInt.toString(), "jxstar", table_name, code_prefix })) {
						setMessage("更新序号失败");
						return false;
					}
				}
			} else {
				String usql = "insert into sys_tablecode(max_value, table_name, code_ext, tenant_id) values(?, ?, ?, ?)";
				DaoParam uparam = _dao.createParam(usql);
				uparam.setUseTransaction(false);
				uparam.addIntValue(Integer.toString(serialInt));
				uparam.addStringValue(table_name);
				uparam.addStringValue(code_prefix);
				uparam.addStringValue("jxstar");
				if (!_dao.update(uparam)) {
					setMessage("更新序号失败");
					return false;
				}
			}
		}
		return true;
	}

	public static boolean isNumeric(String str) {
		Pattern pattern = Pattern.compile("[0-9]*");
		return pattern.matcher(str).matches();
	}

	public boolean checkCodeRepeat(String table_name, String code_col_name, String key_col_name, String code_value,
			String key_value) {
		return MapUtil.hasRecord(util.qryMap("select count(1) as cnt from " + table_name + " where " + code_col_name
				+ " = ? and " + key_col_name + " <> ?", new String[] { code_value, key_value }));
	}

	public boolean codeRepeatDeal(String fun_id, String table_name, String code_col_name, String key_col_name,
			String key_value, Map<String, String> mpRule) {
		String code_prefix = getCodePrefix(fun_id, mpRule);
		String max_code = util.qryMap("select max(" + code_col_name + ") as max_code from " + table_name + " where "
				+ code_col_name + " like concat(?,'%') and system_create_code = '1'", code_prefix).get("max_code");
		String serial_code = Integer
				.toString(StringUtil.toint(max_code.substring(code_prefix.length(), max_code.length())) + 1);
		String codeSerial = getCodeSerial(mpRule);
		while (codeSerial.length() > serial_code.length()) {
			serial_code = "0" + serial_code;
		}
		String new_code = code_prefix + serial_code;
		return util.CommomUpdate(table_name, new String[] { code_col_name }, new String[] { key_col_name },
				new String[] { new_code, key_value });
	}

	private String getCodePrefix(String fun_id, Map<String, String> mpRule) {
		boolean custRule = false;
		String format = MapUtil.getValue(mpRule, "code_ext");
		if (format.length() > 0 && (format.charAt(0) == ':')) {
			custRule = true;
		}
		String extValue = "";
		if (custRule) {
			extValue = getCodeExtend(format);
		} else {
			format = SystemVar.getValue("code.rule.format", "yyyyMM");
			if (format.length() > 0) {
				extValue = DateUtil.getDateValue(format);
			}
		}
		DefineDataManger manger = DefineDataManger.getInstance();
		Map<String, String> mpFun = manger.getFunData(fun_id);
		String prefix = mpFun.get("code_prefix");
		String codeValue = prefix + extValue;
		return codeValue;
	}

	private String getCodeSerial(Map<String, String> mpRule) {
		String serial_code = "";
		if (mpRule != null && !mpRule.isEmpty()) {
			serial_code = mpRule.get("code_no");
		} else {
			serial_code = SystemVar.getValue("code.rule.serial", "000000");
		}
		return serial_code;
	}

	private void removekeyList(String table_name, String code_prefix) {
		String keyn = table_name + ";" + code_prefix;
		Map<String, KeyInfo> keyList = CodeCreator.getInstance().getKeyList();
		if (keyList.containsKey(keyn)) {
			keyList.remove(keyn);
		}
	}

	private String getCodeExtend(String format) {
		if (format == null || format.length() == 0) {
			return "";
		}
		format = format.trim();
		return DateUtil.getDateValue(format.substring(1));
	}

	public Map<String, String> getRule(String fun_id) {
		return util.CommomQryMap("sys_coderule", "code_ext, code_no, code_length",
				new String[] { "tenant_id", "fun_id" }, new String[] { "jxstar", fun_id });
	}

	public boolean upSystemCreate(String table_name, String key_col_name, String key_value, boolean system_create) {
		String is_create = "0";
		if (system_create) {
			is_create = "1";
		}
		return util.boolUpdate("update " + table_name + " set system_create_code = ? where " + key_col_name + " = ?",
				new String[] { is_create, key_value });
	}
}
