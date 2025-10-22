Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_code_elm = Jxstar.findComboData('fyj_code_elm');
	var Datafyj_code_long = Jxstar.findComboData('fyj_code_long');
	var Datafyj_code_format = Jxstar.findComboData('fyj_code_format');

	var cols = [
	{col:{header:'*码元素', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_code_elm
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_code_elm[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_code_elm.length; i++) {
				if (Datafyj_code_elm[i][0] == value)
					return Datafyj_code_elm[i][1];
			}
		}}, field:{name:'code_rule_det__fyj_code_elm',type:'string'}},
	{col:{header:'*长度', width:100, sortable:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_code_long
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_code_long[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_code_long.length; i++) {
				if (Datafyj_code_long[i][0] == value)
					return Datafyj_code_long[i][1];
			}
		}}, field:{name:'code_rule_det__fyj_code_long',type:'string'}},
	{col:{header:'格式', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_code_format
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_code_format[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_code_format.length; i++) {
				if (Datafyj_code_format[i][0] == value)
					return Datafyj_code_format[i][1];
			}
		}}, field:{name:'code_rule_det__fyj_code_format',type:'string'}},
	{col:{header:'内容', width:149, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'code_rule_det__fyj_code_memo',type:'string'}},
	{col:{header:'*序号', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			decimalPrecision:0, maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatInt()}, field:{name:'code_rule_det__fyj_code_sort',type:'int'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'code_rule_det__det_id',type:'string'}},
	{col:{header:'规则ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'code_rule_det__rule_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_code_rule_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}