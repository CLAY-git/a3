Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序号', width:48, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_material_order__fyj_seq_no',type:'int'}},
	{col:{header:'订单号', width:125, sortable:true}, field:{name:'fyj_material_order__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:132, sortable:true}, field:{name:'fyj_material_order__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_material_order__fyj_customer_code',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_material_order__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:122, sortable:true}, field:{name:'fyj_material_order__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:137, sortable:true}, field:{name:'fyj_material_order__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:154, sortable:true}, field:{name:'fyj_material_order__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:139, sortable:true}, field:{name:'fyj_material_order__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:139, sortable:true}, field:{name:'fyj_material_order__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:49, sortable:true}, field:{name:'fyj_material_order__fyj_unit',type:'string'}},
	{col:{header:'计划数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_order__fyj_plan_num',type:'float'}},
	{col:{header:'*BOM编码', width:183, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_product_bom", "layoutPage":"", "sourceField":"fyj_product_bom.fyj_bom_code;fyj_bom_id", "targetField":"fyj_material_order.fyj_bom_code;fyj_bom_id", "whereSql":"fyj_product_bom.fyj_product_id = ? and fyj_product_bom.is_invalid = '0'", "whereValue":"[fyj_material_order__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_material_order.fyj_bom_code"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_material_order_editgrid');
			}
		})}, field:{name:'fyj_material_order__fyj_bom_code',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_order__fyj_order_num',type:'float'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_customer_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_src_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_det_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_order_id',type:'string'}},
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_plan_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_order_det_id',type:'string'}},
	{col:{header:'BOMid', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_order__fyj_bom_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_material_order'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_material_order__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_material_order__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}

config.eventcfg = {
    //查看条码
    setModifyBom: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var src_id = records[0].get("fyj_material_order__fyj_det_id");
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_material_plan__fyj_auditing');
        window.auditing = auditing;
        window.src_id = src_id;
        window.grid = self.grid;
        var where_sql = 'fyj_order_bom_modify.fyj_src_id = ?';
        var where_type = 'string';
        var where_value = src_id;
        //加载数据
        var hdcall = function (grid) {
            //设置外键值与目标功能ID
            grid.destGrid = self.grid;
            //删除GRID的自定义参数
            grid.on('beforedestroy', function (gp) {
                gp.destSrcdetId = null;
                delete gp.destSrcdetId;
                gp.destSrcId = null;
                delete gp.destSrcId;
                gp.destGrid = null;
                delete gp.destGrid;
                gp = null;
                return true;
            });
            //显示数据
            JxUtil.delay(500, function () {
                grid.fkValue = src_id;
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //打开&显示序列号
        var define = Jxstar.findNode('fyj_order_bom_modify');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    }
}
		
	return new Jxstar.GridNode(config);
}