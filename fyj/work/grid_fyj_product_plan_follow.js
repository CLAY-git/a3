Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_finish_state = Jxstar.findComboData('fyj_finish_state');
	var Datafyj_work_state = Jxstar.findComboData('fyj_work_state');
	var Datafyj_in_state = Jxstar.findComboData('fyj_in_state');

	var cols = [
	{col:{header:'计划状态', width:102, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_finish_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_finish_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_finish_state.length; i++) {
				if (Datafyj_finish_state[i][0] == value)
					return Datafyj_finish_state[i][1];
			}
		}}, field:{name:'fyj_product_plan__fyj_plan_state',type:'string'}},
	{col:{header:'生产状态', width:75, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_work_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_work_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_work_state.length; i++) {
				if (Datafyj_work_state[i][0] == value)
					return Datafyj_work_state[i][1];
			}
		}}, field:{name:'fyj_product_plan__fyj_work_state',type:'string'}},
	{col:{header:'入库状态', width:80, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_in_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_in_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_in_state.length; i++) {
				if (Datafyj_in_state[i][0] == value)
					return Datafyj_in_state[i][1];
			}
		}}, field:{name:'fyj_product_plan__fyj_in_state',type:'string'}},
	{col:{header:'订单号', width:169, sortable:true}, field:{name:'fyj_product_plan__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:162, sortable:true}, field:{name:'fyj_product_plan__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:145, sortable:true}, field:{name:'fyj_product_plan__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_product_plan__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_plan__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:38, sortable:true}, field:{name:'fyj_product_plan__fyj_unit',type:'string'}},
	{col:{header:'计划数量', width:133, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_plan_num',type:'float'}},
	{col:{header:'小组', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_team_name',type:'string'}},
	{col:{header:'开始时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_plan__fyj_start_date',type:'date'}},
	{col:{header:'结束时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_plan__fyj_end_date',type:'date'}},
	{col:{header:'已排产数量', width:146, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_yet_num',type:'float'}},
	{col:{header:'未排产数量', width:139, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_not_num',type:'float'}},
	{col:{header:'生产完工数', width:120, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_yet_work_num',type:'float'}},
	{col:{header:'生产未完工数', width:121, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_not_work_num',type:'float'}},
	{col:{header:'生产入库数', width:119, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_yet_in_num',type:'float'}},
	{col:{header:'生产未入库数', width:144, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_not_in_num',type:'float'}},
	{col:{header:'客户订单号', width:185, sortable:true}, field:{name:'fyj_product_plan__fyj_customer_order',type:'string'}},
	{col:{header:'客户名称', width:171, sortable:true}, field:{name:'fyj_product_plan__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:152, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_plan__fyj_delivery_date',type:'date'}},
	{col:{header:'物料需求单号', width:139, sortable:true}, field:{name:'fyj_product_plan__fyj_material_plan_code',type:'string'}},
	{col:{header:'订单数量', width:157, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_order_num',type:'float'}},
	{col:{header:'工艺路线', width:100, sortable:true}, field:{name:'fyj_product_plan__fyj_route_name',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_plan_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_order_id',type:'string'}},
	{col:{header:'小组id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_team_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_customer_id',type:'string'}},
	{col:{header:'工艺路线id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_route_id',type:'string'}},
	{col:{header:'物料需求单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_material_plan_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_product_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_order_det_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_src_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_plan__fyj_modify_date',type:'date'}},
	{col:{header:'序号', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_plan__fyj_seq_no',type:'int'}},
	{col:{header:'清单数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_plan__fyj_list_num',type:'float'}},
	{col:{header:'清单单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_list_unit',type:'string'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_plan__fyj_is_plan',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_plan__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_plan_follow'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}