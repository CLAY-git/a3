Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pick_type = Jxstar.findComboData('fyj_pick_type');

	var cols = [
	{col:{header:'单据类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_type.length; i++) {
				if (Datafyj_pick_type[i][0] == value)
					return Datafyj_pick_type[i][1];
			}
		}}, field:{name:'v_pick_imp_src__fyj_src_type',type:'string'}},
	{col:{header:'出库单号', width:190, sortable:true}, field:{name:'v_pick_imp_src__fyj_out_code',type:'string'}},
	{col:{header:'编辑日期', width:127, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_pick_imp_src__fyj_edit_date',type:'date'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_pick_imp_src__fyj_house_name',type:'string'}},
	{col:{header:'交易方', width:174, sortable:true}, field:{name:'v_pick_imp_src__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'v_pick_imp_src__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_pick_imp_src__fyj_sales_user',type:'string'}},
	{col:{header:'备注', width:242, sortable:true}, field:{name:'v_pick_imp_src__fyj_memo',type:'string'}},
	{col:{header:'客户地址', width:100, sortable:true, hidden:true}, field:{name:'v_pick_imp_src__fyj_customer_address',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pick_imp_src__fyj_customer_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pick_imp_src__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pick_imp_src__fyj_out_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_pick_imp_src__fyj_house_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_pick_imp_src'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}