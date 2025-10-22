Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'退货单号', width:142, sortable:true}, field:{name:'fyj_sales_back__fyj_back_code',type:'string'}},
	{col:{header:'订单号', width:172, sortable:true}, field:{name:'fyj_sales_back_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:130, sortable:true}, field:{name:'fyj_sales_back_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:140, sortable:true}, field:{name:'fyj_sales_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:125, sortable:true}, field:{name:'fyj_sales_back_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:114, sortable:true}, field:{name:'fyj_sales_back_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:75, sortable:true}, field:{name:'fyj_sales_back_det__fyj_unit',type:'string'}},
	{col:{header:'退货数量', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back_det__fyj_back_num',type:'float'}},
	{col:{header:'单价', width:96, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back_det__fyj_price',type:'float'}},
	{col:{header:'退货金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back_det__fyj_money',type:'float'}},
	{col:{header:'库位编码', width:192, sortable:true, hidden:true}, field:{name:'fyj_sales_back_det__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:231, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_sales_back_det.fyj_location_id;fyj_location_name;fyj_location_code;", "whereSql":"fyj_base_house.fyj_house_type in ('1','2') and fyj_base_house.fyj_house_id like concat (?,'%')", "whereValue":"{fyj_sales_back__fyj_house_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_sales_back_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_sales_back_det_imp_editgrid');
			}
		})}, field:{name:'fyj_sales_back_det__fyj_location_name',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_sales_back_det__fyj_is_account',type:'string'}},
	{col:{header:'备注', width:285, sortable:true}, field:{name:'fyj_sales_back_det__fyj_det_memo',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_out_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_product_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_order_id',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_back_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_det_id',type:'string'}},
	{col:{header:'出库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_out_det_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back_det__fyj_location_id',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_auditing',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_back__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_edit_dept',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_house_name',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back__fyj_total_money',type:'float'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_back__fyj_memo',type:'string'}},
	{col:{header:'已收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back__fyj_yet_money',type:'float'}},
	{col:{header:'未收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_back__fyj_not_money',type:'float'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_back__fyj_audit_date',type:'date'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back__fyj_edit_deptid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back__fyj_house_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back__fyj_edit_userid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back__fyj_sales_userid',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_back__fyj_customer_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_sales_back_det_imp'
	};
	
	config.param.substat = true;

	
		
	return new Jxstar.GridNode(config);
}