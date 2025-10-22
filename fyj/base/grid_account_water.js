Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_order_type = Jxstar.findComboData('fyj_order_type');

	var cols = [
	{col:{header:'记账日期', width:220, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'account_water__fyj_water_date',type:'date'}},
	{col:{header:'单据类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_order_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_order_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_order_type.length; i++) {
				if (Datafyj_order_type[i][0] == value)
					return Datafyj_order_type[i][1];
			}
		}}, field:{name:'account_water__fyj_order_type',type:'string'}},
	{col:{header:'来源单据编码', width:183, sortable:true}, field:{name:'account_water__fyj_src_code',type:'string'}},
	{col:{header:'供应商/客户名称', width:175, sortable:true}, field:{name:'account_water__fyj_unit_name',type:'string'}},
	{col:{header:'期初金额', width:77, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'account_water__fyj_init_money',type:'float'}},
	{col:{header:'本期金额', width:72, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'account_water__fyj_src_money',type:'float'}},
	{col:{header:'期末金额', width:79, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'account_water__fyj_end_money',type:'float'}},
	{col:{header:'摘要', width:288, sortable:true}, field:{name:'account_water__fyj_summary',type:'string'}},
	{col:{header:'供应商/客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'account_water__fyj_unit_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'account_water__fyj_water_id',type:'string'}},
	{col:{header:'资金账户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'account_water__fyj_account_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'account_water__fyj_src_id',type:'string'}},
	{col:{header:'序号', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'account_water__fyj_seq_no',type:'int'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'account_water'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}